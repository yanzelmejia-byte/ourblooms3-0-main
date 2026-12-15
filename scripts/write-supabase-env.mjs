import { writeFileSync } from 'node:fs'
import { runSupabase } from './supabase-cli.mjs'

const result = runSupabase(['status', '-o', 'env'], { encoding: 'utf8', stdio: 'pipe' })

if (result.error || result.status !== 0) {
  console.error('Could not read local Supabase settings. Start Supabase first with npm run db:start.')
  if (result.stderr) console.error(result.stderr.trim())
  process.exit(1)
}

const values = Object.fromEntries(
  result.stdout
    .split(/\r?\n/)
    .map((line) => line.match(/^(API_URL|PUBLISHABLE_KEY)=(.*)$/))
    .filter(Boolean)
    .map(([, key, value]) => [key, value.replace(/^['"]|['"]$/g, '')]),
)

if (!values.API_URL || !values.PUBLISHABLE_KEY) {
  console.error('Supabase did not return API_URL and PUBLISHABLE_KEY. Check `npx supabase status -o env`.')
  process.exit(1)
}

writeFileSync(
  '.env.local',
  `VITE_SUPABASE_URL=${values.API_URL}\nVITE_SUPABASE_PUBLISHABLE_KEY=${values.PUBLISHABLE_KEY}\n`,
  { mode: 0o600 },
)
console.log('Wrote local Supabase URL and publishable key to .env.local (ignored by Git).')
