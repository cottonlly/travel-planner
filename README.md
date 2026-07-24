# 途程 · Itinerary

地铁路线风格旅行行程规划器。

## 功能

- 空白起始，自由填写目的地、出发日期与行程站点
- 每个停靠点：时间、地点/活动、类别、花费、时长、备注，可标记「已确认」
- 多天行程，左侧切换，每天渲染为一条路线线
- 预算面板：按类别统计花费，可视化进度
- 天气：Open-Meteo（无需 API Key，前端直接调）
- AI 建议：Anthropic API（经后端代理，Key 不暴露给浏览器）
- localStorage 持久化，刷新不丢数据

## 本地开发

```bash
# 安装依赖
npm install

# 复制环境变量模板
cp .env.example .env.local
# 在 .env.local 中填入 ANTHROPIC_API_KEY=sk-ant-...

# 启动（同时启动 Vite 前端 + Express API 代理）
npm run dev
```

浏览器访问 http://localhost:5173

## 部署到 Vercel

1. 在 [Vercel Dashboard](https://vercel.com) 导入此仓库
2. 在项目设置 → Environment Variables 中添加 `ANTHROPIC_API_KEY`
3. Vercel 自动识别 Vite 框架并处理 `api/` 目录下的 Serverless Functions

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | Vite + React 18 |
| API 代理 | Express（本地）/ Vercel Serverless（生产）|
| 天气 | Open-Meteo（免费，无需 Key）|
| AI | Anthropic Messages API（claude-sonnet-4-6）|
| 图标 | lucide-react |
| 字体 | Space Grotesk · Inter · Space Mono |
