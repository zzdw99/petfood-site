import { useState } from 'react'
import { Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { products } from '../data/products'
import { testimonials } from '../data/testimonials'
import { ArticleCard } from '../components/ArticleCard'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { Counter } from '../components/Counter'

const CATEGORIES = [
  { emoji: '🔍', title: '选购指南', desc: '看懂成分表，识破营销话术' },
  { emoji: '🥩', title: '营养知识', desc: '猫狗到底需要什么营养' },
  { emoji: '🍽️', title: '喂养技巧', desc: '不同阶段的实用喂养建议' },
  { emoji: '⚠️', title: '健康安全', desc: '哪些食物有毒、如何避坑' },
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
        <div className="hero-bg" aria-hidden="true">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
          <span className="blob blob-3" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">🐾 科学喂养 · 从这里开始</span>
          <h1 className="hero-title">
            读懂每一口食物
            <br />
            给毛孩子<span className="grad-text">更好的爱</span>
          </h1>
          <p className="hero-subtitle">
            狗粮怎么挑？猫咪要补什么？干湿粮怎么选、一天喂多少？
            <br />
            毛孩食堂用专业又通俗的科普，帮你成为更懂吃的铲屎官。
          </p>
          <div className="hero-actions">
            <Link to="/articles" className="btn btn-primary btn-lg">
              开始阅读科普
            </Link>
            <Link to="/calculator" className="btn btn-ghost btn-lg">
              🧮 试试喂养计算器
            </Link>
          </div>
          <div className="hero-trust">
            <span className="hero-trust-avatars">
              <span>🐶</span>
              <span>🐱</span>
              <span>🐹</span>
              <span>🐰</span>
            </span>
            <span>已陪伴上千位铲屎官科学养宠</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-card hero-card-1">🐶</span>
          <span className="hero-card hero-card-2">🐱</span>
          <span className="hero-card hero-card-3">🦴</span>
          <span className="hero-card hero-card-4">🐟</span>
        </div>
      </section>

      {/* Stats */}
      <Reveal>
        <section className="stats">
          <div className="stat">
            <span className="stat-num">
              <Counter to={articles.length} suffix="+" />
            </span>
            <span className="stat-label">科普文章</span>
          </div>
          <div className="stat">
            <span className="stat-num">
              <Counter to={products.length} suffix="+" />
            </span>
            <span className="stat-label">食品测评</span>
          </div>
          <div className="stat">
            <span className="stat-num">
              <Counter to={4} />
            </span>
            <span className="stat-label">知识分类</span>
          </div>
          <div className="stat">
            <span className="stat-num">
              <Counter to={100} suffix="%" />
            </span>
            <span className="stat-label">科学循证</span>
          </div>
        </section>
      </Reveal>

      {/* Categories */}
      <Reveal>
        <section className="section">
          <div className="section-head">
            <h2>🧭 按主题浏览</h2>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="r-item">
                <Link to="/articles" className="category-card">
                  <span className="category-emoji">{c.emoji}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <span className="category-arrow">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Featured articles */}
      <Reveal>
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
      </Reveal>

      {/* Why us */}
      <Reveal>
        <section className="section why">
          <div className="section-head">
            <h2>💛 为什么信赖毛孩食堂</h2>
          </div>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="r-item">
                <div className="why-card">
                  <span className="why-emoji">{w.emoji}</span>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Featured products */}
      <Reveal>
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
      </Reveal>

      {/* Testimonials */}
      <Reveal>
        <section className="section">
          <div className="section-head">
            <h2>💬 铲屎官们怎么说</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80} className="r-item">
                <figure className="testimonial">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <span className="testimonial-avatar">{t.avatar}</span>
                    <span>
                      <strong>{t.name}</strong>
                      <small>{t.role}</small>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Newsletter */}
      <Reveal>
        <section className="newsletter">
          <div className="newsletter-inner">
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
          </div>
        </section>
      </Reveal>
    </div>
  )
}
