# OurBlooms

OurBlooms is a React and Vite flower shop backed by Supabase. It includes account sign-up, login, password reset, a database-driven flower shop, per-account carts, checkout, and private order confirmations.

## Run locally on Windows

1. Open Docker Desktop and wait for it to finish starting.
2. In this folder, run `npm install` if needed.
3. Start Supabase with `npm run db:start`.
4. Apply the database migrations and product seed data with `npm run db:migrate`.
5. Write the local API URL and key to the ignored `.env.local` file with `npm run db:env`.
6. Start the website with `npm run dev`, then open the Vite URL (usually `http://localhost:5173`).

Run `npm run db:verify` to check the seeded products, order creation, and that one account cannot read or add items to another account's order. The command creates temporary local test accounts and deletes them when it finishes.

Local Supabase Studio is at `http://localhost:54323`, and local reset emails are captured at `http://localhost:54324`.

## Shop features

- Shop products and prices load from the `products` table.
- Cart items are saved in browser storage under a separate key for each signed-in user.
- Checkout writes an `orders` row and related `order_items` rows.
- Row Level Security policies limit order reads and writes to the signed-in owner.
- `unit_price` records the price paid at checkout, so later product price changes do not rewrite order history.

See [LOCAL_WINDOWS_SETUP.md](LOCAL_WINDOWS_SETUP.md) for troubleshooting and daily startup steps. Database changes are tracked in `supabase/migrations` and should be committed with the code.
