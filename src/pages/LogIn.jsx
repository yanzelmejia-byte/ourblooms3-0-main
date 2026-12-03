import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

function LogIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin(event) {
    event.preventDefault()
    setMessage('')


    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password })

      if (error) {
        setMessage(error.message)
      } else {
        setMessage('You are logged in!')
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleForgotPassword() {
    setMessage('')

    if (!email) {
      setMessage('Enter your email above first.')
      return
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) {
        setMessage(error.message)
      } else {
        window.location.href = '/check-email'
      }
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card auth-card-login" aria-labelledby="login-title">
        <h1 id="login-title">Log In</h1>
        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />

          <button className="forgot-link" type="button" onClick={handleForgotPassword}>Forgot password?</button>
          {message && <p className="auth-message" role="status">{message}</p>}

          <div className="auth-actions auth-actions-center">
            <button className="auth-button" type="submit" disabled={isLoading}>
              {isLoading ? 'LOGGING IN…' : 'LOG IN'}
            </button>
            <p>New to OurBlooms? <a href="/signup">Sign up</a></p>
          </div>
        </form>
      </section>
    </main>
  )
}

export default LogIn
