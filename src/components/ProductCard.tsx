import { Link } from 'react-router-dom'
import type { Product } from '../data/products'

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <span className="stars" title={`${rating} 分`}>
      {'★'.repeat(full)}
      {half ? '⯨' : ''}
      <span className="rating-num">{rating.toFixed(1)}</span>
    </span>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-head">
        <span className="product-emoji">{product.emoji}</span>
        <Stars rating={product.rating} />
      </div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-brand">
        {product.brand} · {product.petType} · {product.foodType}
      </p>
      <ul className="product-highlights">
        {product.highlights.map((h) => (
          <li key={h}>✓ {h}</li>
        ))}
      </ul>
      <div className="product-foot">
        <span className="product-best">适合：{product.bestFor}</span>
        <span className="product-price">{product.priceRange}</span>
      </div>
    </Link>
  )
}
