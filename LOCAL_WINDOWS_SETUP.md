# Run OurBlooms locally on Windows

## One-time setup

1. Install and open [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/). Wait until Docker Desktop says it is running.
2. Open this project folder in a terminal (the folder containing `package.json`) and run `npm install` if dependencies are not installed yet.
3. Start the local Supabase services:

   ```powershell
   npm run db:start
   ```

   The first start downloads the service images and can take a few minutes.
4. Generate this computer's local Supabase URL and publishable key:

   ```powershell
   npm run db:env
   ```

   This creates `.env.local`, which is ignored by Git. Do not copy Codespaces credentials into it.
5. Start the website:

   ```powershell
   npm run dev
   ```

   Open the local URL Vite prints (usually `http://localhost:5173`). If the dev server was already running when `.env.local` was created, stop and restart it.

## For the presentation

Open Docker Desktop and wait for it to finish starting. In the project terminal run `npm run db:start`, then `npm run dev` in a second terminal. Visit `http://localhost:5173`.

Local Supabase Studio is at `http://localhost:54323`. Password reset emails are captured in local Mailpit at `http://localhost:54324`; they are not delivered to Gmail by the local SMTP setup.

When finished, stop the website with Ctrl+C in its terminal and stop Supabase with:

```powershell
npm run db:stop
```

The local users and data belong to this computer's local database and are separate from the Codespace database.

## If a port is busy

Supabase uses ports 54321–54327 and Vite uses 5173 by default. Close another local Supabase project or app using the conflicting port, then retry `npm run db:start`. Do not delete Docker volumes to resolve a port conflict.
