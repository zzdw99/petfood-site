import { Link, useParams } from 'react-router-dom'
import { articles, getArticle, getRelated } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'

export function ArticleDetail() {
  const { id } = useParams()
  const article = id ? getArticle(id) : undefined

  if (!article) {
    return (
      <div className="page">
        <header className="page-head">
          <h1>😿 找不到这篇文章</h1>
          <p>它可能被毛孩子叼走了。</p>
        </header>
        <Link to="/articles" className="btn btn-primary">
          ← 返回文章列表
        </Link>
      </div>
    )
  }

  const index = articles.findIndex((a) => a.id === article.id)
  const prev = index > 0 ? articles[index - 1] : null
  const next = index < articles.length - 1 ? articles[index + 1] : null
  const related = getRelated(article)
  const toc = article.content
    .map((s, i) => ({ heading: s.heading, i }))
    .filter((s) => s.heading)

  return (
    <article className="page article-detail">
      <nav className="breadcrumb">
        <Link to="/">首页</Link>
        <span>/</span>
        <Link to="/articles">科普文章</Link>
        <span>/</span>
        <span className="breadcrumb-current">{article.title}</span>
      </nav>

      <div className="detail-hero">
        <span className="detail-emoji">{article.emoji}</span>
        <div className="article-tags">
          <span className="tag tag-category">{article.category}</span>
          <span className="tag tag-pet">{article.petType}</span>
        </div>
        <h1 className="detail-title">{article.title}</h1>
        <p className="detail-excerpt">{article.excerpt}</p>
        <p className="detail-byline">
          ✍️ {article.author} · {article.date} · 阅读约 {article.readMinutes} 分钟
        </p>
      </div>

      <div className="detail-layout">
        {/* 目录 */}
        {toc.length > 0 && (
          <aside className="toc">
            <p className="toc-title">目录</p>
            <ol>
              {toc.map((s) => (
                <li key={s.i}>
                  <button
                    type="button"
                    className="toc-link"
                    onClick={() =>
                      document
                        .getElementById(`sec-${s.i}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                  >
                    {s.heading}
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        )}

        {/* 正文 */}
        <div className="detail-body">
          {article.content.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 id={`sec-${i}`} className="section-heading">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </section>
          ))}

          <div className="detail-note">
            ⚠️ 温馨提示：本文仅供科普参考。每只宠物情况不同，特殊健康问题请咨询专业兽医。
          </div>
        </div>
      </div>

      {/* 上一篇 / 下一篇 */}
      <nav className="pager">
        {prev ? (
          <Link to={`/articles/${prev.id}`} className="pager-link">
            <span className="pager-dir">← 上一篇</span>
            <span className="pager-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/articles/${next.id}`} className="pager-link pager-next">
            <span className="pager-dir">下一篇 →</span>
            <span className="pager-title">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {/* 相关阅读 */}
      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>📎 相关阅读</h2>
          </div>
          <div className="card-grid">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
