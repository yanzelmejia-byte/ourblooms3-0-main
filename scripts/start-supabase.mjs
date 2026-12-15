import { spawnSync } from 'node:child_process'
import { runSupabase } from './supabase-cli.mjs'

const isCodespaces = process.env.CODESPACES === 'true'

let result

if (isCodespaces) {
  // Codespaces needs this Docker bridge firewall rule; Windows and other local
  // environments do not have iptables and should start Supabase directly.
  const command = [
    'sudo iptables-legacy -C FORWARD -i br-+ -j ACCEPT 2>/dev/null ||',
    '(sudo iptables-legacy -I FORWARD -i br-+ -j ACCEPT &&',
    'sudo iptables-legacy -I FORWARD -o br-+ -j ACCEPT)',
    '&& npx supabase start',
  ].join(' ')
  result = spawnSync('bash', ['-lc', command], { stdio: 'inherit' })
} else {
  result = runSupabase(['start'])
}

if (result.error) {
  console.error(`Could not start Supabase: ${result.error.message}`)
  process.exit(1)
}

process.exit(result.status ?? 1)
