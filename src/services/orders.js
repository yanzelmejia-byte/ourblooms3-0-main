import { supabase } from '../supabaseClient.js'

export async function createOrder(customer, items, total) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured.') }
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      total: Number(total),
    })
    .select()
    .single()

  if (orderError) return { data: null, error: orderError }

  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.id,
    quantity: item.quantity,
    unit_price: Number(item.price),
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) return { data: null, error: itemsError }

  return { data: order, error: null }
}

export async function getOrderById(id) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured.') }
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(id, product_id, quantity, unit_price, products(id, name, image_url))')
    .eq('id', id)
    .maybeSingle()

  return { data, error }
}
