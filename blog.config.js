// 注: process.env.XX是Vercel的环境变量，配置方式见：https://docs.tangly1024.com/article/how-to-config-notion-next#c4768010ae7d44609b744e79e2f9959a

const BLOG = {
  API_BASE_URL: process.env.API_BASE_URL || 'https://app.notion.com/api/v3', // API默认请求地址,可以配置成自己的地址例如：https://[xxxxx].notion.site/api/v3
  // 你的 Notion 博客主页 ID（页面需「分享 → 发布到网页」后才可被读取）
  NOTION_PAGE_ID: process.env.NOTION_PAGE_ID || '43ab2782da8980a5a115c3fdba24d8a2',
  THEME: process.env.NEXT_PUBLIC_THEME || 'fuwari', // 主题目录名，例如 fuwari, heo, hexo, matery, next, simple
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

  // RSS订阅
  ENABLE_RSS: process.env.NEXT_PUBLIC_ENABLE_RSS || true,
  RSS_FULL_CONTENT: process.env.RSS_FULL_CONTENT || true,

  // 其它复杂配置（沿用 NotionNext 的 /conf/ 目录）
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

  // 高级用法
  ...require('./conf/layout-map.config'),
  ...require('./conf/notion.config'),
  ...require('./conf/dev.config'),

  // 自定义外部脚本，外部样式
  CUSTOM_EXTERNAL_JS: [''],
  CUSTOM_EXTERNAL_CSS: [''],

  // 自定义菜单
  CUSTOM_MENU: process.env.NEXT_PUBLIC_CUSTOM_MENU || true,

  // 文章列表相关设置
  CAN_COPY: process.env.NEXT_PUBLIC_CAN_COPY || true,

  ...require('./conf/techgrow.config'),

  // 侧栏布局 是否反转(左变右,右变左)
  LAYOUT_SIDEBAR_REVERSE:
    process.env.NEXT_PUBLIC_LAYOUT_SIDEBAR_REVERSE || false,

  // 欢迎语打字效果
  GREETING_WORDS: process.env.NEXT_PUBLIC_GREETING_WORDS || '你好，欢迎来到我的博客🎉',
  GREETING_WORDS_TYPE_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_TYPE_SPEED || 200,
  GREETING_WORDS_BACK_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_BACK_SPEED || 100,

  // uuid重定向至 slug
  UUID_REDIRECT: process.env.UUID_REDIRECT || false,

  // 内嵌 Notion 子页面 URL 跟随父级文章路径
  INNER_PAGE_URL_PARENT_PATH:
    process.env.NEXT_PUBLIC_INNER_PAGE_URL_PARENT_PATH || false
}

module.exports = BLOG
