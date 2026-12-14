import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logOut, updatePassword } from '../services/auth.js'
import { useAuth } from '../context/useAuth.js'

function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [updated, setUpdated] = useState(false)
  const { user, loading, isPasswordRecovery } = useAuth()
  const navigate = useNavigate()

  if (loading) return <main className="auth-page auth-page-with-background"><p>Loading…</p></main>
  if (!user || !isPasswordRecovery) return <main className="auth-page auth-page-with-background"><section className="auth-card auth-card-login">
    <h1>Reset link unavailable</h1><p className="auth-message auth-error">This link is invalid or has expired.</p>
    <p className="auth-switch"><Link to="/forgot-password">Request a new reset link</Link></p>
  </section></main>

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    if (password.length < 8) return setMessage('Password must be at least 8 characters.')
    if (password !== confirmPassword) return setMessage('Passwords do not match.')
    setIsLoading(true)
    try {
      const { error } = await updatePassword(password)
      if (error) setMessage(error.message)
      else {
        // Supabase keeps the recovery session alive after updateUser. End it so /login stays a login page.
        await logOut()
        setMessage('Password updated.')
        setUpdated(true)
        window.setTimeout(() => navigate('/login'), 1300)
      }
    } catch {
      setMessage('We could not update your password. Please request a new reset link.')
    } finally {
      setIsLoading(false)
    }
  }

  return <main className="auth-page auth-page-with-background"><section className="auth-card auth-card-login" aria-labelledby="reset-title">
    <p className="auth-eyebrow">One more step</p><h1 id="reset-title">Choose a new password</h1>
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-password">New password</label><input id="new-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <label htmlFor="confirm-new-password">Confirm new password</label><input id="confirm-new-password" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      {message && <p className={`auth-message ${updated ? 'auth-success' : 'auth-error'}`} role={updated ? 'status' : 'alert'}>{message}</p>}
      {!updated && <button className="auth-button" type="submit" disabled={isLoading}>{isLoading ? 'Updating password…' : 'Update password'}</button>}
    </form>
  </section></main>
}

export default ResetPasswordPage
