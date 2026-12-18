/**
 * 给 NotionNext 的 next.config.js 注入子路径部署能力。
 * 用法: node scripts/apply-base-path.mjs <path-to-next.config.js>
 *
 * GitHub Pages 的项目站点（https://<user>.github.io/<repo>/）必须设置 basePath，
 * 否则 _next 静态资源会全部 404。
 */
import fs from 'node:fs'

const target = process.argv[2] || 'app/next.config.js'
const MARK = 'basePath: process.env.NEXT_PUBLIC_BASE_PATH'

let src = fs.readFileSync(target, 'utf8')

if (src.includes(MARK)) {
  console.log('[apply-base-path] already patched')
  process.exit(0)
}

const anchor = '  output: getOutput(),'
if (!src.includes(anchor)) {
  console.error('[apply-base-path] anchor not found, upstream config changed?')
  process.exit(1)
}

src = src.replace(
  anchor,
  `${anchor}\n  // ---- injected by scripts/apply-base-path.mjs ----\n  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,\n  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || undefined,\n  trailingSlash: true,`
)

fs.writeFileSync(target, src)
console.log('[apply-base-path] patched', target)
