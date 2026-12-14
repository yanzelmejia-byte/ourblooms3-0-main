import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { signUp } from '../services/auth.js'
import { useAuth } from '../context/useAuth.js'

function SignUpPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  if (loading) return <main className="auth-page auth-page-with-background"><p>Loading…</p></main>
  if (user) return <Navigate to="/account" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) return setMessage('Please fill in every field.')
    if (!email.includes('@')) return setMessage('Enter a valid email address.')
    if (password.length < 8) return setMessage('Password must be at least 8 characters.')
    if (password !== confirmPassword) return setMessage('Passwords do not match.')
    setIsLoading(true)
    try {
      const { error } = await signUp(fullName.trim(), email.trim(), password)
      if (error) setMessage(error.message)
      else navigate('/account')
    } catch {
      setMessage('We could not create your account. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return <main className="auth-page auth-page-with-background"><section className="auth-card" aria-labelledby="signup-title">
    <p className="auth-eyebrow">A little more OurBlooms</p><h1 id="signup-title">Create your account</h1>
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="full-name">Full name</label><input id="full-name" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
      <label htmlFor="signup-email">Email</label><input id="signup-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="signup-password">Password</label><input id="signup-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <label htmlFor="confirm-password">Confirm password</label><input id="confirm-password" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      {message && <p className="auth-message auth-error" role="alert">{message}</p>}
      <button className="auth-button" type="submit" disabled={isLoading}>{isLoading ? 'Creating account…' : 'Create account'}</button>
      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </form>
  </section></main>
}

export default SignUpPage
