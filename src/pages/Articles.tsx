import { useMemo, useState } from 'react'
import { articles, type ArticleCategory } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'

const CATEGORIES: (ArticleCategory | '全部')[] = [
  '全部',
  '选购指南',
  '营养知识',
  '喂养技巧',
  '健康安全',
]

export function Articles() {
  const [category, setCategory] = useState<ArticleCategory | '全部'>('全部')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => {
      const matchCat = category === '全部' || a.category === category
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.content.some(
          (s) =>
            (s.heading ?? '').toLowerCase().includes(q) ||
            s.paragraphs.some((p) => p.toLowerCase().includes(q)),
        )
      return matchCat && matchQuery
    })
  }, [category, query])

  return (
    <div className="page">
      <header className="page-head">
        <h1>📚 科普文章</h1>
        <p>从选购到喂养，把宠物饮食的知识讲清楚。</p>
      </header>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="search"
          placeholder="搜索文章，例如「成分表」「猫咪」「换粮」"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chips">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={'chip' + (category === c ? ' active' : '')}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="result-count">共 {list.length} 篇文章</p>

      {list.length > 0 ? (
        <div className="card-grid">
          {list.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <p className="empty-state">😿 没有找到匹配的文章，换个关键词试试？</p>
      )}
    </div>
  )
}
