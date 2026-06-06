import { useState } from 'react'
import { faqs } from '../data/faq'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="page">
      <header className="page-head">
        <h1>❓ 常见问题</h1>
        <p>关于喂养的高频疑问，我们一次性讲清楚。</p>
      </header>

      <div className="faq-list">
        {faqs.map((item, i) => {
          const open = openIndex === i
          return (
            <div key={i} className={'faq-item' + (open ? ' open' : '')}>
              <button
                className="faq-q"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
              >
                <span>{item.q}</span>
                <span className="faq-icon">{open ? '−' : '+'}</span>
              </button>
              {open && <div className="faq-a">{item.a}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
