# 🐾 毛孩食堂 · 宠物食品科普站

一个专注宠物饮食科普的内容网站：教你看懂成分表、了解猫狗营养、科学选粮，并提供食品推荐、品牌介绍与实用工具。

- **纯前端**（无后端），内容数据化，易维护、易部署
- **技术栈**：React + TypeScript + Vite + React Router

## ✨ 功能

- 📚 **科普文章**：10 篇文章，分类筛选 + 关键词搜索，详情页带**目录**、作者署名、相关阅读、上一篇/下一篇
- 🛒 **食品推荐**：9 款产品，可按宠物/食品类型筛选、按评分/价格排序，**产品详情页**含介绍与喂养建议
- 🏷️ **品牌页**：各品牌特色与代表产品
- 🧮 **喂养量计算器**：按体重/阶段/活动量估算每日喂食量
- ❓ **常见问题**：高频养宠疑问解答
- 🌙 **深色模式**：跟随系统或手动切换，本地记忆
- 📱 **响应式**：桌面与手机自适应，移动端汉堡菜单

## 🚀 本地运行

```bash
npm install
npm run dev      # 启动开发服务器（默认 http://localhost:5173）
```

构建生产版本：

```bash
npm run build    # 产物输出到 dist/
npm run preview  # 本地预览构建结果
```

## 🌐 部署上线

本项目是纯静态站点，非常适合一键部署。已附带 `vercel.json` 与 `netlify.toml`（含 SPA 路由回退配置）。

### 方式一：Vercel（推荐）
1. 把代码推到 GitHub 仓库。
2. 登录 [vercel.com](https://vercel.com) → New Project → 导入该仓库。
3. 框架自动识别为 Vite，直接点 **Deploy** 即可。

### 方式二：Netlify
1. 把代码推到 GitHub 仓库。
2. 登录 [netlify.com](https://netlify.com) → Add new site → Import from Git。
3. 构建命令 `npm run build`、发布目录 `dist`（已在 `netlify.toml` 中配置）→ Deploy。

### 方式三：命令行（需登录各自账号）
```bash
npm i -g vercel && vercel        # 按提示登录并部署
# 或
npm i -g netlify-cli && netlify deploy --prod
```

## 📁 目录结构

```
src/
├── components/   通用组件（导航、页脚、卡片）
├── pages/        页面（首页/文章/产品/品牌/计算器/FAQ/关于）
├── data/         内容数据（文章、产品、品牌、FAQ）
├── hooks/        自定义 Hook（深色模式）
├── App.tsx       路由
└── index.css     全局样式与主题变量
```

> 想增删内容？改 `src/data/` 下的数据文件即可，无需改动组件。

## 📄 许可证

本项目仅供学习与演示使用。内容为科普性质，不能替代兽医诊断。
