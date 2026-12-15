import { formatPrice } from '../../utils/formatPrice.js'

function ArrangementCard({ product, onAddToCart }) {
  const soldOut = Number(product.stock) <= 0

  return (
    <article className="arrangement-card">
      <div className="arrangement-caption">
        <h2>{product.name}</h2>
        <span>{formatPrice(product.price)} / bunch</span>
      </div>
      <img src={product.image_url} alt={product.name} />
      <p className="product-description">{product.description}</p>
      <button className="shop-button product-add" type="button" disabled={soldOut} onClick={() => onAddToCart(product)}>
        {soldOut ? 'Sold out' : 'Add to cart'}
      </button>
    </article>
  )
}

export default ArrangementCard
