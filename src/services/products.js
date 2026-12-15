import { supabase } from '../supabaseClient.js'

export async function getProducts() {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured.') }
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('name', { ascending: true })

  return { data, error }
}

export async function getProductById(id) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured.') }
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  return { data, error }
}
