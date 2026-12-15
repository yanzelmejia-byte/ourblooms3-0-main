import { runSupabase } from './supabase-cli.mjs'

const result = runSupabase(['stop'])

if (result.error) {
  console.error(`Could not stop Supabase: ${result.error.message}`)
  process.exit(1)
}

process.exit(result.status ?? 1)
