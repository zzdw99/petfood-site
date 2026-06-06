import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link to={`/articles/${article.id}`} className="article-card">
      <div className="article-emoji">{article.emoji}</div>
      <div className="article-body">
        <div className="article-tags">
          <span className="tag tag-category">{article.category}</span>
          <span className="tag tag-pet">{article.petType}</span>
        </div>
        <h3 className="article-title">{article.title}</h3>
        <p className="article-excerpt">{article.excerpt}</p>
        <span className="article-meta">
          📖 {article.readMinutes} 分钟 · {article.date}
        </span>
      </div>
    </Link>
  )
}
