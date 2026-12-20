# B2B 网站 SEO 建站教程示范站

一个面向工业制造、企业服务、批发采购类网站的 B2B SEO 建站示范站。基于 Astro 静态站点生成，站点本身就是一套可落地的 SEO 规范样例：中文 TDK、结构化数据（JSON-LD）、语义化标签、面包屑、sitemap、robots、移动优先渲染、询盘转化表单，以及高端 ToB 视觉与滚动动效。

## 在线访问

- GitHub Pages：https://chenjiyong-2026.github.io

## 本地运行

```bash
npm install
npm start        # 开发预览 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 目录结构

- `src/pages/` — 页面（首页、产品、解决方案、客户案例、教程、关于、联系）
- `src/components/` — 组件（导航、页脚、Hero、卡片、表单、动效等）
- `src/config/` — 站点配置（`settings.js` 管 TDK/域名，`nav.js`、`footer.js` 管导航）
- `src/styles/` — 设计系统（主题变量、排版、全局动效）
- `public/` — 静态资源（robots.txt、favicon、分享图、Hero 插画）

## SEO 配置要点

1. **域名**：修改 `astro.config.mjs` 的 `site`、`src/config/settings.js` 的 `url`、`public/robots.txt` 的 Sitemap 地址，三处保持一致。
2. **TDK**：每个页面通过 `<Page>` / `<Layout>` 传入 `title`、`description`。
3. **结构化数据**：页面可传入 `schema`（Article / Product / BreadcrumbList 等），站点级组织与网站 schema 自动注入。
4. **sitemap**：由 `@astrojs/sitemap` 自动生成，`contact-thank-you` 已排除。
5. **图片**：全部使用 SVG（文本格式），利于版本管理与加载性能。

## 部署

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布到 GitHub Pages。需在仓库 Settings → Pages 中将 Source 设为 GitHub Actions（首次部署时操作一次）。
