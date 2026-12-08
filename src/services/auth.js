import { supabase } from '../supabaseClient.js'

function unavailable() {
  return { data: null, error: new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.') }
}

export async function signUp(fullName, email, password) {
  if (!supabase) return unavailable()
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } })
  return { data, error }
}

export async function logIn(email, password) {
  if (!supabase) return unavailable()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { data, error }
}

export async function sendPasswordReset(email) {
  if (!supabase) return unavailable()
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` })
  return { data, error }
}

export async function updatePassword(newPassword) {
  if (!supabase) return unavailable()
  const { data, error } = await supabase.auth.updateUser({ password: newPassword })
  return { data, error }
}

export async function logOut() {
  if (!supabase) return unavailable()
  const { data, error } = await supabase.auth.signOut()
  return { data, error }
}
