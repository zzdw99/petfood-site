import { useMemo, useState } from 'react'
import { products, type ProductPet, type FoodType } from '../data/products'
import { ProductCard } from '../components/ProductCard'

const PETS: (ProductPet | '全部')[] = ['全部', '狗狗', '猫咪']
const TYPES: (FoodType | '全部')[] = ['全部', '干粮', '湿粮', '冻干', '零食']

type Sort = 'rating' | 'price-asc' | 'price-desc'

const SORTS: { key: Sort; label: string }[] = [
  { key: 'rating', label: '评分最高' },
  { key: 'price-asc', label: '价格从低到高' },
  { key: 'price-desc', label: '价格从高到低' },
]

export function Products() {
  const [pet, setPet] = useState<ProductPet | '全部'>('全部')
  const [type, setType] = useState<FoodType | '全部'>('全部')
  const [sort, setSort] = useState<Sort>('rating')

  const list = useMemo(() => {
    const filtered = products.filter(
      (p) => (pet === '全部' || p.petType === pet) && (type === '全部' || p.foodType === type),
    )
    const sorted = [...filtered]
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    else if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else sorted.sort((a, b) => b.price - a.price)
    return sorted
  }, [pet, type, sort])

  return (
    <div className="page">
      <header className="page-head">
        <h1>🛒 食品推荐</h1>
        <p>我们精选了一些口碑不错的宠物食品，按需筛选与排序。</p>
      </header>

      <div className="filter-row">
        <div className="chips">
          {PETS.map((f) => (
            <button
              key={f}
              className={'chip' + (pet === f ? ' active' : '')}
              onClick={() => setPet(f)}
            >
              {f === '全部' ? '全部宠物' : f === '狗狗' ? '🐶 狗狗' : '🐱 猫咪'}
            </button>
          ))}
        </div>

        <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              排序：{s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="chips chips-sub">
        {TYPES.map((t) => (
          <button
            key={t}
            className={'chip chip-sm' + (type === t ? ' active' : '')}
            onClick={() => setType(t)}
          >
            {t === '全部' ? '全部类型' : t}
          </button>
        ))}
      </div>

      <p className="result-count">共 {list.length} 款产品</p>

      {list.length > 0 ? (
        <div className="card-grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="empty-state">🐾 没有符合条件的产品，试试放宽筛选。</p>
      )}

      <p className="disclaimer">
        * 价格区间仅供参考，推荐基于公开资料整理，不构成购买建议。
      </p>
    </div>
  )
}
