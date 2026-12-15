import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LogIn from './pages/LogIn.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'
import CheckEmailPage from './pages/CheckEmailPage.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Account from './pages/Account.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderConfirmation from './pages/OrderConfirmation.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './styles/site.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="site-shell">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/order-confirmation/:id" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/account" element={<Account />} />
            <Route path="/check-email" element={<CheckEmailPage />} />
            <Route path="*" element={<main className="inner-page"><h1 className="page-title">Page not found</h1><a href="/">Back to home</a></main>} />
          </Routes>
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
