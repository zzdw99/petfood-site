import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Articles } from './pages/Articles'
import { ArticleDetail } from './pages/ArticleDetail'
import { Products } from './pages/Products'
import { ProductDetail } from './pages/ProductDetail'
import { Brands } from './pages/Brands'
import { Calculator } from './pages/Calculator'
import { Faq } from './pages/Faq'
import { About } from './pages/About'

/** Scroll back to the top whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <div className="page">
                <header className="page-head">
                  <h1>🐾 走丢了…</h1>
                  <p>这个页面不存在，回首页看看吧。</p>
                </header>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
