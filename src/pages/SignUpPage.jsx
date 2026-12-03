import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

function SignUpPage() {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSignUp(event) {
    event.preventDefault()
    setMessage('')

    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone_number: phone,
          },
        },
      })

      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Account created! Check your email!')
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <h1 id="signup-title">Sign Up</h1>
        <form onSubmit={handleSignUp}>
          <label htmlFor="full-name">Full Name</label>
          <input id="full-name" name="fullName" autoComplete="name" required value={fullName} onChange={(event) => setFullName(event.target.value)} />

          <label htmlFor="signup-email">Email</label>
          <input id="signup-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />

          <label htmlFor="phone">Phone Number <span>(optional)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />

          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" name="password" type="password" autoComplete="new-password" minLength="6" required value={password} onChange={(event) => setPassword(event.target.value)} />

          {message && <p className="auth-message" role="status">{message}</p>}

          <div className="auth-actions">
            <p>Already have an account? <a href="/login">Log in</a></p>
            <button className="auth-button" type="submit" disabled={isLoading}>
              {isLoading ? 'CREATING…' : 'SIGN UP'}
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default SignUpPage
