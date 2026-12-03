import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LogIn from './pages/LogIn.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'
import CheckEmailPage from './pages/CheckEmailPage.jsx'
import './styles/site.css'

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  let page = <HomePage />

  if (path === '/about') page = <AboutPage />
  if (path === '/gallery') page = <GalleryPage />
  if (path === '/signup') page = <SignUpPage />
  if (path === '/login' || path === '/log-in') page = <LogIn />
  if (path === '/reset-password') page = <ResetPasswordPage />
  if (path === '/check-email') page = <CheckEmailPage />

  return (
    <div className="site-shell">
      <Header />
      {page}
    </div>
  )
}

export default App
