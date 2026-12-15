import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import PageTitle from '../components/shared/PageTitle.jsx'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'
import { createOrder } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../styles/shop.css'

export default function Checkout() {
  const { user } = useAuth()
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState({
    name: user?.user_metadata?.full_name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (cartItems.length === 0) return <Navigate to="/cart" replace />

  function handleChange(event) {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!customer.name.trim()) return setError('Please enter your full name.')
    if (!customer.email.trim()) return setError('Please enter your email address.')
    if (!customer.email.includes('@')) return setError('Please enter an email address that contains @.')
    if (!customer.phone.trim()) return setError('Please enter your phone number.')
    if (customer.phone.replace(/\D/g, '').length < 10) return setError('Please enter a phone number with at least 10 digits.')
    if (!customer.address.trim()) return setError('Please enter your delivery address.')

    setSubmitting(true)
    let data
    let orderError
    try {
      ({ data, error: orderError } = await createOrder(customer, cartItems, cartTotal))
    } catch {
      orderError = new Error('Order request failed')
    } finally {
      setSubmitting(false)
    }

    if (orderError || !data) {
      setError('We could not place your order. Please try again.')
      return
    }

    clearCart()
    navigate(`/order-confirmation/${data.id}`)
  }

  return (
    <main className="inner-page shop-page checkout-page">
      <PageTitle>Checkout</PageTitle>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2>Delivery details</h2>
          <label htmlFor="customer-name">Full name</label>
          <input id="customer-name" name="name" autoComplete="name" value={customer.name} onChange={handleChange} />
          <label htmlFor="customer-email">Email</label>
          <input id="customer-email" name="email" type="email" autoComplete="email" value={customer.email} onChange={handleChange} />
          <label htmlFor="customer-phone">Phone</label>
          <input id="customer-phone" name="phone" type="tel" autoComplete="tel" value={customer.phone} onChange={handleChange} />
          <label htmlFor="customer-address">Delivery address</label>
          <textarea id="customer-address" name="address" autoComplete="street-address" rows="3" value={customer.address} onChange={handleChange} />
          {error && <p className="shop-error" role="alert">{error}</p>}
          <button className="shop-button" type="submit" disabled={submitting}>
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
          <Link className="cart-continue" to="/cart">Return to cart</Link>
        </form>
        <aside className="checkout-summary">
          <h2>Your order</h2>
          {cartItems.map((item) => (
            <div className="checkout-summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>{formatPrice(Number(item.price) * item.quantity)}</strong>
            </div>
          ))}
          <div className="checkout-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></div>
          <p>Taxes and delivery are not included.</p>
        </aside>
      </div>
    </main>
  )
}
