import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSavePassword(event) {
    event.preventDefault()
    setMessage('')


    const { error } = await supabase.auth.updateUser({ password })
    setMessage(error ? error.message : 'Password updated. You can now log in.')
  }

  return (
    <main className="auth-page">
      <section className="auth-card auth-card-login" aria-labelledby="reset-title">
        <h1 id="reset-title">Choose a new password</h1>
        <form onSubmit={handleSavePassword}>
          <label htmlFor="new-password">New Password</label>
          <input id="new-password" type="password" minLength="6" autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          {message && <p className="auth-message" role="status">{message}</p>}
          <div className="auth-actions auth-actions-center">
            <button className="auth-button" type="submit">SAVE PASSWORD</button>
            <p><a href="/login">Back to log in</a></p>
          </div>
        </form>
      </section>
    </main>
  )
}

export default ResetPasswordPage
