export function About() {
  return (
    <div className="page about">
      <header className="page-head">
        <h1>ℹ️ 关于毛孩食堂</h1>
        <p>一个专注宠物饮食科普的小站。</p>
      </header>

      <div className="about-body">
        <p>
          「毛孩食堂」相信，<strong>科学喂养是给毛孩子最好的爱</strong>。市面上的宠物食品五花八门，
          各种营销概念让人眼花缭乱。我们希望用通俗、客观的方式，把宠物营养与选粮的知识讲清楚，
          帮每一位铲屎官做出更明智的选择。
        </p>

        <h2>我们提供什么</h2>
        <ul className="about-list">
          <li>🔍 <strong>选购指南</strong>：教你看懂成分表，识破营销话术</li>
          <li>🥩 <strong>营养知识</strong>：猫狗到底需要什么，一次讲明白</li>
          <li>🍽️ <strong>喂养技巧</strong>：不同阶段、不同场景的实用建议</li>
          <li>⚠️ <strong>健康安全</strong>：哪些食物有毒、如何避坑</li>
        </ul>

        <h2>一点声明</h2>
        <p>
          本站所有内容均为科普性质，基于公开资料整理，<strong>不能替代兽医的专业诊断与建议</strong>。
          当你的宠物出现健康问题，或有特殊饮食需求时，请务必咨询执业兽医。
        </p>

        <div className="about-cta">
          🐾 愿每个毛孩子，都能吃得健康、活得开心。
        </div>
      </div>
    </div>
  )
}
