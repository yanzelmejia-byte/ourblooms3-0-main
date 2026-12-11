import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { logIn } from '../services/auth.js'
import { useAuth } from '../context/useAuth.js'

function LogIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  if (loading) return <main className="auth-page auth-page-with-background"><p>Loading…</p></main>
  if (user) return <Navigate to="/account" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setIsLoading(true)
    try {
      const { error } = await logIn(email.trim(), password)
      if (error) setMessage('Incorrect email or password.')
      else navigate('/account')
    } catch {
      setMessage('Incorrect email or password.')
    } finally {
      setIsLoading(false)
    }
  }

  return <main className="auth-page auth-page-with-background"><section className="auth-card auth-card-login" aria-labelledby="login-title">
    <p className="auth-eyebrow">Welcome back</p><h1 id="login-title">Log in</h1>
    <form onSubmit={handleSubmit}>
      <label htmlFor="login-email">Email</label><input id="login-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="login-password">Password</label><input id="login-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <Link className="forgot-link" to="/forgot-password">Forgot your password?</Link>
      {message && <p className="auth-message auth-error" role="alert">{message}</p>}
      <button className="auth-button" type="submit" disabled={isLoading}>{isLoading ? 'Logging in…' : 'Log in'}</button>
      <p className="auth-switch">New here? <Link to="/signup">Sign up</Link></p>
    </form>
  </section></main>
}

export default LogIn
