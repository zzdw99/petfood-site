import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

const links = [
  { to: '/', label: '首页', end: true },
  { to: '/articles', label: '科普文章' },
  { to: '/products', label: '食品推荐' },
  { to: '/brands', label: '品牌' },
  { to: '/calculator', label: '喂养计算器' },
  { to: '/faq', label: '常见问题' },
  { to: '/about', label: '关于' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-logo">🐾</span>
          <span className="brand-name">毛孩食堂</span>
        </NavLink>

        <div className="nav-right">
          <button className="theme-toggle" aria-label="切换主题" onClick={toggle}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            className="nav-toggle"
            aria-label="菜单"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>

        <nav className={'nav-links' + (open ? ' open' : '')}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
