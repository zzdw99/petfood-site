import { Link } from 'react-router-dom'
import { brands, productsByBrand } from '../data/brands'
import { ProductCard } from '../components/ProductCard'

export function Brands() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>🏷️ 品牌一览</h1>
        <p>了解每个品牌的特色与代表产品。</p>
      </header>

      <div className="brand-list">
        {brands.map((brand) => {
          const items = productsByBrand(brand.name)
          return (
            <section key={brand.name} className="brand-block">
              <div className="brand-header">
                <span className="brand-emoji">{brand.emoji}</span>
                <div>
                  <h2 className="brand-title">
                    {brand.name}
                    <span className="brand-tagline">{brand.tagline}</span>
                  </h2>
                  <p className="brand-desc">{brand.description}</p>
                </div>
              </div>

              {items.length > 0 && (
                <div className="card-grid">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>

      <p className="disclaimer">
        * 品牌与产品信息基于公开资料整理，不构成商业推广或购买建议。
      </p>

      <p style={{ marginTop: '1rem' }}>
        <Link to="/products" className="see-all">
          查看全部产品 →
        </Link>
      </p>
    </div>
  )
}
