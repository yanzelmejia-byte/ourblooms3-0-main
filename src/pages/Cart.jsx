import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'
import PageTitle from '../components/shared/PageTitle.jsx'
import '../styles/shop.css'

export default function Cart() {
  const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart()

  return (
    <main className="inner-page shop-page cart-page">
      <PageTitle>Your Cart</PageTitle>
      {cartItems.length === 0 ? (
        <section className="shop-state cart-empty">
          <h2>Your cart is empty</h2>
          <Link className="shop-button" to="/gallery">Browse the Shop</Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Items in your cart">
            {cartItems.map((item) => (
              <article className="cart-row" key={item.id}>
                <img src={item.image_url} alt="" />
                <div className="cart-item-info">
                  <h2>{item.name}</h2>
                  <p>{formatPrice(item.price)} / bunch</p>
                  <div className="cart-quantity" aria-label={`Quantity for ${item.name}`}>
                    <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="cart-line-end">
                  <strong>{formatPrice(Number(item.price) * item.quantity)}</strong>
                  <button className="cart-remove" type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </article>
            ))}
          </section>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div>
            <p>Taxes and delivery are not included.</p>
            <Link className="shop-button" to="/checkout">Continue to Checkout</Link>
            <Link className="cart-continue" to="/gallery">Continue shopping</Link>
          </aside>
        </div>
      )}
    </main>
  )
}
