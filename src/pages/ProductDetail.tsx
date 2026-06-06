import { Link, useParams } from 'react-router-dom'
import { getProduct, getRelatedProducts } from '../data/products'
import { ProductCard } from '../components/ProductCard'

export function ProductDetail() {
  const { id } = useParams()
  const product = id ? getProduct(id) : undefined

  if (!product) {
    return (
      <div className="page">
        <header className="page-head">
          <h1>🐾 找不到这款产品</h1>
          <p>它可能已经下架了。</p>
        </header>
        <Link to="/products" className="btn btn-primary">
          ← 返回食品推荐
        </Link>
      </div>
    )
  }

  const related = getRelatedProducts(product)
  const fullStars = Math.round(product.rating)

  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link to="/">首页</Link>
        <span>/</span>
        <Link to="/products">食品推荐</Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="pd-hero">
        <div className="pd-emoji">{product.emoji}</div>
        <div className="pd-info">
          <div className="article-tags">
            <span className="tag tag-pet">{product.petType}</span>
            <span className="tag">{product.foodType}</span>
            <Link to="/brands" className="tag tag-category">
              {product.brand}
            </Link>
          </div>
          <h1 className="pd-name">{product.name}</h1>
          <p className="pd-rating">
            <span className="stars">{'★'.repeat(fullStars)}</span>
            <span className="rating-num">{product.rating.toFixed(1)} 分</span>
          </p>
          <p className="pd-price">{product.priceRange}</p>
          <p className="pd-best">👍 适合：{product.bestFor}</p>
        </div>
      </div>

      <div className="pd-section">
        <h2>产品介绍</h2>
        <p>{product.description}</p>
      </div>

      <div className="pd-columns">
        <div className="pd-section">
          <h2>核心亮点</h2>
          <ul className="product-highlights pd-highlights">
            {product.highlights.map((h) => (
              <li key={h}>✓ {h}</li>
            ))}
          </ul>
        </div>
        <div className="pd-section">
          <h2>喂养建议</h2>
          <p>{product.feedingTip}</p>
        </div>
      </div>

      <div className="disclaimer">
        * 本页信息基于公开资料整理，价格仅供参考，不构成购买建议。请结合自家宠物情况选择。
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>🛒 同类推荐</h2>
          </div>
          <div className="card-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
