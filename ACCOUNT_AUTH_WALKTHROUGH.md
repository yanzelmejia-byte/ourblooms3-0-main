# OurBlooms account pages: walkthrough

## How the pieces fit together

1. `src/lib/supabase.js` creates one Supabase client from the two Vite environment variables. It returns `null` if setup is missing, so the app can still open and the form can show a useful setup error instead of crashing.
2. `src/services/auth.js` is the only place that calls `supabase.auth`. Each wrapper returns `{ data, error }`. Pages describe what the person is trying to do; the service translates that into the Supabase method. If the backend API changes later, there is one place to adjust.
3. `AuthProvider` asks `getSession()` for the saved login when the app starts, then subscribes to `onAuthStateChange()` for sign in, sign out, and password recovery. Its cleanup unsubscribes, so React mounting and unmounting does not leave extra listeners behind. The `loading` flag keeps `/account` from redirecting before the first session check finishes.
4. `BrowserRouter` and `Routes` give each URL a page, and `useNavigate()` changes pages after a successful action without a full refresh. The account route checks the shared user and sends logged-out visitors to `/login`.
5. Each form owns its temporary input, loading, and feedback state with `useState`. That keeps typing immediate and makes it possible to prevent duplicate submissions while Supabase is responding.

## Why these Supabase methods?

| User action | Function in `auth.js` | Supabase method | Why this one |
| --- | --- | --- | --- |
| Create an account | `signUp(fullName, email, password)` | `signUp()` | Creates the email/password user; `options.data.full_name` stores the name as user metadata. |
| Log in | `logIn(email, password)` | `signInWithPassword()` | Checks an email/password pair and starts a session. Errors are shown as the same message so the page does not say whether an email exists. |
| Ask for a reset link | `sendPasswordReset(email)` | `resetPasswordForEmail()` | Sends the recovery email and points its return link to `/reset-password`. The UI always uses one neutral response. |
| Save a new password | `updatePassword(newPassword)` | `updateUser()` | Changes the password for the user authenticated by the recovery link. |
| Log out | `logOut()` | `signOut()` | Ends the current session; AuthContext then updates the navbar and protected route. |

## Follow along in your GitHub Codespace

The local Supabase Docker services and forwarded port URLs belong to your Codespace, so do these setup steps in its terminal and Ports panel:

1. Open the repository folder containing `package.json`. Install dependencies with `npm install`.
2. Start the local Supabase services with `npm run db:start`. In the Ports panel, make port `54321` Public. Keep the port `54323` Studio and `54324` Mailpit available for checking users and emails.
3. Copy the API URL and publishable key into the ignored local env file:

   ```sh
   npx supabase status -o env | sed -n 's/^API_URL=/VITE_SUPABASE_URL=/p; s/^PUBLISHABLE_KEY=/VITE_SUPABASE_PUBLISHABLE_KEY=/p' > .env.local
   ```

   Edit `VITE_SUPABASE_URL` to the public forwarded URL for port `54321` (no trailing slash). Keep the publishable key from the command. `.env.local` is ignored by git. Restart the Vite server after changing it.

4. In `supabase/config.toml`, replace both `127.0.0.1` redirect URLs with the forwarded app origin for port `5173`, like `https://YOUR-CODESPACE-5173.app.github.dev`. Set `site_url` to that origin, and include both the origin and the same origin plus `/reset-password` in `additional_redirect_urls`.
5. Apply the redirect change by running `npm run db:stop`, then `npm run db:start`.
6. Run `npm run dev`. Open the forwarded app port `5173`. For password recovery, request a link and open it through Mailpit on `54324`.

## Practice the flow

1. On `/signup`, enter a name, email, and matching passwords of at least 8 characters. The account page should greet you by name.
2. Log out from the navbar or account page. Try a wrong password on `/login`; the page should only say `Incorrect email or password`.
3. Use `/forgot-password`. Check Mailpit for a real account's link; an unknown address gets the same on-page response.
4. Open the email link, set a matching new password, and log in again with it.
5. While logged out, open `/account` directly. It should send you to `/login`. Log in and refresh `/account`; the saved session should remain.

### Quick concepts

- Controlled inputs use React state as the source of truth. This makes validation run before a request, including the matching-password check.
- The submit button's loading text and disabled state communicate that a request is underway and prevent accidental double submits.
- The reset recovery event is tracked separately from an ordinary logged-in session. That lets `/reset-password` reject a direct visit without a valid recovery link.
- The reset form does not ask the user to log in again after the update; it shows success briefly and then takes them to `/login`, as the assignment specifies.
