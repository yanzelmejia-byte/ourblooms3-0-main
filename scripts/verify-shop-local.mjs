import { createClient } from '@supabase/supabase-js'
import { runSupabase } from './supabase-cli.mjs'

const status = runSupabase(['status', '-o', 'env'], { encoding: 'utf8', stdio: 'pipe' })
if (status.status !== 0) throw new Error('Could not read local Supabase settings.')

const settings = Object.fromEntries(status.stdout
  .split(/\r?\n/)
  .map((line) => line.match(/^([A-Z_]+)=(.*)$/))
  .filter(Boolean)
  .map(([, key, value]) => [key, value.replace(/^['"]|['"]$/g, '')]))

const admin = createClient(settings.API_URL, settings.SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})
const anon = settings.PUBLISHABLE_KEY ?? settings.ANON_KEY
const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
const password = `Test-${suffix}-Strong!`
const createdUserIds = []
let productId
let originalPrice

async function createTestClient(label) {
  const email = `ourblooms-${label}-${suffix}@example.test`
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  if (error) throw error
  createdUserIds.push(data.user.id)

  const client = createClient(settings.API_URL, anon, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { error: signInError } = await client.auth.signInWithPassword({ email, password })
  if (signInError) throw signInError
  return client
}

try {
  const firstUser = await createTestClient('a')
  const secondUser = await createTestClient('b')

  const { data: products, error: productsError } = await firstUser
    .from('products').select('id, name, price').order('id')
  if (productsError || products.length !== 9) throw productsError ?? new Error('Expected nine seeded products.')
  console.log('PASS: authenticated user can read all 9 products.')

  const product = products[0]
  productId = product.id
  originalPrice = Number(product.price)
  const { data: order, error: orderError } = await firstUser.from('orders').insert({
    customer_name: 'Local Shop Test',
    email: 'shop-test@example.test',
    phone: '2125550199',
    address: '123 Test Street',
    total: Number(product.price),
  }).select().single()
  if (orderError) throw orderError

  const { error: itemError } = await firstUser.from('order_items').insert({
    order_id: order.id,
    product_id: product.id,
    quantity: 1,
    unit_price: Number(product.price),
  })
  if (itemError) throw itemError

  const { data: ownOrder, error: ownOrderError } = await firstUser.from('orders')
    .select('*, order_items(id, quantity, unit_price, products(name))')
    .eq('id', order.id).single()
  if (ownOrderError || ownOrder.order_items.length !== 1) {
    throw ownOrderError ?? new Error('The order did not return its item.')
  }
  console.log('PASS: owner can place an order and reload its item and price snapshot.')

  const { error: priceChangeError } = await admin.from('products')
    .update({ price: originalPrice + 1 }).eq('id', productId)
  if (priceChangeError) throw priceChangeError
  const { data: orderAfterPriceChange, error: rereadError } = await firstUser.from('orders')
    .select('order_items(unit_price)').eq('id', order.id).single()
  if (rereadError || Number(orderAfterPriceChange.order_items[0].unit_price) !== originalPrice) {
    throw rereadError ?? new Error('The stored order price changed with the product price.')
  }
  console.log('PASS: an order keeps its saved price if the product price changes.')

  const { data: hiddenOrder, error: hiddenOrderError } = await secondUser.from('orders')
    .select('id').eq('id', order.id).maybeSingle()
  if (hiddenOrderError || hiddenOrder !== null) {
    throw hiddenOrderError ?? new Error('Another user could read this order.')
  }
  console.log('PASS: another user cannot read the order.')

  const { error: crossUserInsertError } = await secondUser.from('order_items').insert({
    order_id: order.id,
    product_id: product.id,
    quantity: 1,
    unit_price: Number(product.price),
  })
  if (!crossUserInsertError) throw new Error('Another user added an item to this order.')
  console.log('PASS: another user cannot add items to the order.')
} finally {
  if (productId !== undefined && originalPrice !== undefined) {
    const { error } = await admin.from('products').update({ price: originalPrice }).eq('id', productId)
    if (error) console.error(`Could not restore test product price: ${error.message}`)
  }
  for (const userId of createdUserIds) {
    const { error } = await admin.auth.admin.deleteUser(userId)
    if (error) console.error(`Could not remove temporary local test user ${userId}: ${error.message}`)
  }
}
