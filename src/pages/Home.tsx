import { useState } from 'react'
import { Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { products } from '../data/products'
import { ArticleCard } from '../components/ArticleCard'
import { ProductCard } from '../components/ProductCard'

const CATEGORIES = [
  { to: '/articles', emoji: '🔍', title: '选购指南', desc: '看懂成分表，识破营销话术' },
  { to: '/articles', emoji: '🥩', title: '营养知识', desc: '猫狗到底需要什么营养' },
  { to: '/articles', emoji: '🍽️', title: '喂养技巧', desc: '不同阶段的实用喂养建议' },
  { to: '/articles', emoji: '⚠️', title: '健康安全', desc: '哪些食物有毒、如何避坑' },
]

const WHY = [
  { emoji: '🩺', title: '专业可信', desc: '内容由营养编辑与兽医共同把关，有据可循。' },
  { emoji: '🎯', title: '客观中立', desc: '不吹捧、不带货，只讲对毛孩子真正有用的。' },
  { emoji: '💡', title: '通俗易懂', desc: '把复杂的营养学，讲成你一看就懂的大白话。' },
]

export function Home() {
  const featuredArticles = articles.slice(0, 3)
  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🐾 科学喂养 · 从这里开始</span>
          <h1 className="hero-title">
            读懂每一口食物<br />给毛孩子更好的爱
          </h1>
          <p className="hero-subtitle">
            狗粮怎么挑？猫咪要补什么？干湿粮怎么选、一天喂多少？
            <br />
            毛孩食堂用专业又通俗的科普，帮你成为更懂吃的铲屎官。
          </p>
          <div className="hero-actions">
            <Link to="/articles" className="btn btn-primary">
              开始阅读科普
            </Link>
            <Link to="/calculator" className="btn btn-ghost">
              🧮 试试喂养计算器
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span>🐶</span>
          <span>🐱</span>
          <span>🦴</span>
          <span>🐟</span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stat">
          <span className="stat-num">{articles.length}+</span>
          <span className="stat-label">科普文章</span>
        </div>
        <div className="stat">
          <span className="stat-num">{products.length}+</span>
          <span className="stat-label">食品测评</span>
        </div>
        <div className="stat">
          <span className="stat-num">4</span>
          <span className="stat-label">知识分类</span>
        </div>
        <div className="stat">
          <span className="stat-num">100%</span>
          <span className="stat-label">科学循证</span>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-head">
          <h2>🧭 按主题浏览</h2>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.title} to={c.to} className="category-card">
              <span className="category-emoji">{c.emoji}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured articles */}
      <section className="section">
        <div className="section-head">
          <h2>📚 精选科普</h2>
          <Link to="/articles" className="see-all">
            查看全部 →
          </Link>
        </div>
        <div className="card-grid">
          {featuredArticles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="section why">
        <div className="section-head">
          <h2>💛 为什么信赖毛孩食堂</h2>
        </div>
        <div className="why-grid">
          {WHY.map((w) => (
            <div key={w.title} className="why-card">
              <span className="why-emoji">{w.emoji}</span>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="section-head">
          <h2>🛒 高分推荐</h2>
          <Link to="/products" className="see-all">
            查看全部 →
          </Link>
        </div>
        <div className="card-grid">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>📬 订阅养宠小知识</h2>
        <p>每周一封，把最新的喂养科普送到你邮箱。</p>
        {subscribed ? (
          <p className="newsletter-ok">🎉 订阅成功，谢谢你对毛孩子的用心！</p>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubscribed(true)
            }}
          >
            <input
              type="email"
              required
              placeholder="输入你的邮箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              订阅
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
