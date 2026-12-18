// 站点配置（NotionNext）
// 完整可用配置项见 https://github.com/tangly1024/NotionNext/blob/main/blog.config.js

const BLOG = {
  API_BASE_URL: process.env.API_BASE_URL || 'https://app.notion.com/api/v3',
  // 你的 Notion 博客主页 ID（页面需「分享 → 发布到网页」后才可被读取）
  // 现在指向 NotionNext 官方示例页，仅用于验证部署链路；发布你自己的页面后换成自己的 ID
  // 也可不改文件，直接在仓库 Settings → Variables 里加 NOTION_PAGE_ID 覆盖
  NOTION_PAGE_ID: process.env.NOTION_PAGE_ID || '398f93b9208b80bb9be8cdae6e2914d1',
  THEME: process.env.NEXT_PUBLIC_THEME || 'fuwari',
  LANG: process.env.NEXT_PUBLIC_LANG || 'zh-CN',
  SINCE: process.env.NEXT_PUBLIC_SINCE || 2026,

  PSEUDO_STATIC: process.env.NEXT_PUBLIC_PSEUDO_STATIC || false,
  NEXT_REVALIDATE_SECOND: process.env.NEXT_PUBLIC_REVALIDATE_SECOND || 60,
  REVALIDATION_TOKEN: process.env.REVALIDATION_TOKEN || '',
  APPEARANCE: process.env.NEXT_PUBLIC_APPEARANCE || 'auto',
  APPEARANCE_DARK_TIME: process.env.NEXT_PUBLIC_APPEARANCE_DARK_TIME || [18, 6],

  AUTHOR: process.env.NEXT_PUBLIC_AUTHOR || 'Allsungood',
  BIO: process.env.NEXT_PUBLIC_BIO || '记录与思考',
  LINK: process.env.NEXT_PUBLIC_LINK || 'https://allsungood.github.io/blog',
  KEYWORDS: process.env.NEXT_PUBLIC_KEYWORD || '博客, Notion, 记录',
  BLOG_FAVICON: process.env.NEXT_PUBLIC_FAVICON || '/favicon.ico',
  PWA_ENABLE: process.env.NEXT_PUBLIC_PWA_ENABLE || false,
  BEI_AN: process.env.NEXT_PUBLIC_BEI_AN || '',
  BEI_AN_LINK: process.env.NEXT_PUBLIC_BEI_AN_LINK || 'https://beian.miit.gov.cn/',
  BEI_AN_GONGAN: process.env.NEXT_PUBLIC_BEI_AN_GONGAN || '',

  // RSS 订阅
  ENABLE_RSS: process.env.NEXT_PUBLIC_ENABLE_RSS || true,
  RSS_FULL_CONTENT: process.env.RSS_FULL_CONTENT || true,

  // 其余配置沿用 NotionNext 的 /conf/ 目录
  ...require('./conf/comment.config'),
  ...require('./conf/contact.config'),
  ...require('./conf/post.config'),
  ...require('./conf/analytics.config'),
  ...require('./conf/image.config'),
  ...require('./conf/font.config'),
  ...require('./conf/right-click-menu'),
  ...require('./conf/code.config'),
  ...require('./conf/animation.config'),
  ...require('./conf/widget.config'),
  ...require('./conf/ad.config'),
  ...require('./conf/plugin.config'),
  ...require('./conf/ai.config'),
  ...require('./conf/performance.config'),
  ...require('./conf/top-tag.config'),

  ...require('./conf/layout-map.config'),
  ...require('./conf/notion.config'),
  ...require('./conf/dev.config'),

  CUSTOM_EXTERNAL_JS: [''],
  CUSTOM_EXTERNAL_CSS: [''],
  CUSTOM_MENU: process.env.NEXT_PUBLIC_CUSTOM_MENU || true,
  CAN_COPY: process.env.NEXT_PUBLIC_CAN_COPY || true,

  ...require('./conf/techgrow.config'),

  LAYOUT_SIDEBAR_REVERSE:
    process.env.NEXT_PUBLIC_LAYOUT_SIDEBAR_REVERSE || false,

  GREETING_WORDS: process.env.NEXT_PUBLIC_GREETING_WORDS || '你好，欢迎来到我的博客🎉',
  GREETING_WORDS_TYPE_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_TYPE_SPEED || 200,
  GREETING_WORDS_BACK_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_BACK_SPEED || 100,

  UUID_REDIRECT: process.env.UUID_REDIRECT || false,

  INNER_PAGE_URL_PARENT_PATH:
    process.env.NEXT_PUBLIC_INNER_PAGE_URL_PARENT_PATH || false
}

module.exports = BLOG
