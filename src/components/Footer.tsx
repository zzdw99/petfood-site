import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div className="footer-col footer-about">
            <p className="footer-brand">🐾 毛孩食堂</p>
            <p className="footer-text">
              专注宠物饮食科普，用通俗、客观的内容，帮每位铲屎官科学喂养。
            </p>
          </div>

          <div className="footer-col">
            <h4>内容导航</h4>
            <Link to="/articles">科普文章</Link>
            <Link to="/products">食品推荐</Link>
            <Link to="/calculator">喂养计算器</Link>
          </div>

          <div className="footer-col">
            <h4>了解我们</h4>
            <Link to="/about">关于我们</Link>
            <Link to="/faq">常见问题</Link>
          </div>

          <div className="footer-col">
            <h4>合作联系</h4>
            <a href="mailto:hello@maohai.example">hello@maohai.example</a>
            <span className="footer-muted">工作日 10:00–18:00</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} 毛孩食堂 · 用心为毛孩子</span>
          <span className="footer-muted">内容仅供科普参考，不能替代兽医诊断</span>
        </div>
      </div>
    </footer>
  )
}
