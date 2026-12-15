import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { logOut } from '../services/auth.js'
import { useCart } from '../context/useCart.js'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  async function handleLogOut() {
    await logOut()
    setMenuOpen(false)
    navigate('/login')
  }

  const closeMenu = () => setMenuOpen(false)
  const link = (label, to) => <NavLink key={label} to={to} onClick={closeMenu}>{label}</NavLink>

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Our Blooms home">Jannat</Link>
      <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {link('Gallery', '/gallery')}{link('About', '/about')}{link(`Cart (${cartCount})`, '/cart')}
        <a href="mailto:hello@ourblooms.com" onClick={closeMenu}>Contact</a>
        {user ? <>{link('Account', '/account')}<button type="button" className="nav-logout" onClick={handleLogOut}>Log out</button></> : <>{link('Sign up', '/signup')}{link('Log in', '/login')}</>}
      </nav>
    </header>
  )
}

export default Header
