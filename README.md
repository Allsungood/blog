# 我的 Notion 博客

NotionNext + GitHub Pages 搭建的个人博客，内容全部来自 Notion 页面。

- 站点地址：https://allsungood.github.io/blog/
- 内容来源：Notion 页面（需「分享 → 发布到网页」）

## 仓库结构

仓库只放站点配置，NotionNext 源码在 CI 里按固定提交拉取，所以仓库很轻，也方便升级。

```
blog.config.js                站点配置（站点名、作者、主题、Notion 页面 ID）
scripts/apply-base-path.mjs   给 NotionNext 注入 basePath，让它能跑在 /blog 子路径下
.github/workflows/deploy.yml  构建并部署到 GitHub Pages
```

## 怎么改

| 想改什么 | 改哪里 |
| --- | --- |
| 换 Notion 页面 | 仓库 Settings → Secrets and variables → Actions → Variables 新增 `NOTION_PAGE_ID`，或改 `blog.config.js` 里的 `NOTION_PAGE_ID` |
| 换主题 | `blog.config.js` 的 `THEME`（可选项见 https://github.com/tangly1024/NotionNext/tree/main/themes） |
| 改作者 / 简介 / 站点地址 | `blog.config.js` 的 `AUTHOR` / `BIO` / `LINK` |
| 升级 NotionNext | 改 `.github/workflows/deploy.yml` 里的 `UPSTREAM_SHA` |

## 内容怎么更新

Notion 里的改动不会立刻出现在网站上：工作流每天北京时间 04:00 自动重建一次。
想马上生效，去 Actions 里手动跑一次 `Build and Deploy Blog`（Run workflow）。

## 部署原理

1. 拉取 NotionNext（固定提交 `eaf0f0d`）
2. 复制本仓库的 `blog.config.js`，并给 `next.config.js` 注入 `basePath=/blog`
3. `yarn export` 静态导出到 `app/out`
4. `actions/deploy-pages` 发布到 GitHub Pages
