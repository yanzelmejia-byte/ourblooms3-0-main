import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { spawnSync } from 'node:child_process'

export function supabaseEnvironment() {
  const env = { ...process.env }

  if (process.platform === 'win32') {
    const paths = [dirname(process.execPath)]
    if (env.LOCALAPPDATA) {
      const dockerBin = join(env.LOCALAPPDATA, 'Programs', 'DockerDesktop', 'resources', 'bin')
      if (existsSync(join(dockerBin, 'docker.exe'))) paths.push(dockerBin)
    }
    paths.push(env.PATH ?? '')
    env.PATH = paths.join(';')
  }

  return env
}

export function runSupabase(args, options = {}) {
  const cliPath = join(process.cwd(), 'node_modules', 'supabase', 'dist', 'supabase.js')

  if (!existsSync(cliPath)) {
    console.error('Supabase CLI is missing. Run `npm install` in the project folder, then try again.')
    return { status: 1 }
  }

  return spawnSync(process.execPath, [cliPath, ...args], {
    stdio: 'inherit',
    ...options,
    env: { ...supabaseEnvironment(), ...options.env },
  })
}
