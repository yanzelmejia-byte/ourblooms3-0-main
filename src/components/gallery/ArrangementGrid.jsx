import { useEffect, useState } from 'react'
import { getProducts } from '../../services/products.js'
import { useCart } from '../../context/useCart.js'
import SectionLabel from '../shared/SectionLabel.jsx'
import ArrangementCard from './ArrangementCard.jsx'

function ArrangementGrid() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    let active = true
    getProducts().then(({ data, error }) => {
      if (!active) return
      setProducts(data ?? [])
      setHasError(Boolean(error))
      setLoading(false)
    })
    return () => { active = false }
  }, [])

  return (
    <section className="arrangements-section content-grid">
      <SectionLabel>Seasonal arrangements</SectionLabel>
      {loading ? <p className="shop-state" role="status">Loading products…</p> : hasError ? (
        <p className="shop-error" role="alert">Could not load products. Try again later.</p>
      ) : products.length === 0 ? (
        <p className="shop-state">There are no flower bunches available right now.</p>
      ) : (
        <div className="arrangement-grid">
          {products.map((product) => (
            <ArrangementCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ArrangementGrid
