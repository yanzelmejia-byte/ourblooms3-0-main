import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageTitle from '../components/shared/PageTitle.jsx'
import { getOrderById } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../styles/shop.css'

export default function OrderConfirmation() {
  const { id } = useParams()
  const [result, setResult] = useState({ id: null, order: null, error: false })

  useEffect(() => {
    let active = true
    getOrderById(id).then(({ data, error }) => {
      if (!active) return
      setResult({ id, order: data, error: Boolean(error) })
    })
    return () => { active = false }
  }, [id])

  const loading = result.id !== id
  const order = loading ? null : result.order
  const loadError = !loading && result.error

  return (
    <main className="inner-page shop-page confirmation-page">
      <PageTitle>Order Confirmation</PageTitle>
      {loading ? <p className="shop-state" role="status">Loading your order…</p> : !order || loadError ? (
        <section className="shop-state cart-empty">
          <h2>Order not found</h2>
          <p>This order may not exist or may belong to another account.</p>
          <Link className="shop-button" to="/gallery">Keep shopping</Link>
        </section>
      ) : (
        <section className="confirmation-card">
          <p className="confirmation-kicker">Thank you, {order.customer_name}!</p>
          <h2>Your flowers are on their way to being prepared.</h2>
          <p className="order-number">Order number <strong>#{order.id}</strong></p>
          <div className="confirmation-items">
            {order.order_items?.map((item) => (
              <div className="checkout-summary-row" key={item.id}>
                <span>{item.products?.name ?? 'Flower bunch'} × {item.quantity}</span>
                <strong>{formatPrice(Number(item.unit_price) * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="checkout-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
          <div className="delivery-address"><strong>Delivering to</strong><p>{order.customer_name}<br />{order.address}</p></div>
          <Link className="shop-button" to="/gallery">Keep shopping</Link>
        </section>
      )}
    </main>
  )
}
