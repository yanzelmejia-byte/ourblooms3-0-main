import { Navigate, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'
import { logOut } from '../services/auth.js'

function Account() {
  const { user, loading } = useAuth()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  if (loading) return <main className="auth-page"><p>Loading…</p></main>
  if (!user) return <Navigate to="/login" replace />

  async function handleLogOut() {
    setIsLoading(true)
    const { error: logoutError } = await logOut()
    if (logoutError) {
      setError(logoutError.message)
      setIsLoading(false)
      return
    }
    navigate('/login')
  }

  const fullName = user.user_metadata?.full_name || user.email
  return <main className="auth-page"><section className="auth-card account-card" aria-labelledby="account-title">
    <p className="auth-eyebrow">Your OurBlooms account</p><h1 id="account-title">Welcome, {fullName}</h1>
    <p className="account-email">{user.email}</p>
    {error && <p className="auth-message auth-error" role="alert">{error}</p>}
    <button className="auth-button" type="button" onClick={handleLogOut} disabled={isLoading}>{isLoading ? 'Logging out…' : 'Log out'}</button>
  </section></main>
}

export default Account
