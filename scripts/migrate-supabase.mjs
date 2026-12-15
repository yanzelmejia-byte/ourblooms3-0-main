import { runSupabase } from './supabase-cli.mjs'

const result = runSupabase(['migration', 'up'])

if (result.error) {
  console.error(`Could not apply Supabase migrations: ${result.error.message}`)
  process.exit(1)
}

process.exit(result.status ?? 1)
