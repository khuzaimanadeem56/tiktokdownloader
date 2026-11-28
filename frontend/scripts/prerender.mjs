import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

const ROUTES = [
  '/',
  '/tiktok-mp3-downloader',
  '/tiktok-photo-downloader',
  '/tiktok-slideshow-downloader',
  '/about',
  '/faq',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/dmca',
  '/blog',
  '/blog/how-to-save-tiktok-videos-on-iphone',
  '/blog/how-to-download-tiktok-videos-on-android',
  '/blog/how-to-convert-tiktok-to-mp3',
]

function escapeAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeText(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildHeadMarkup(head) {
  const lines = []
  const title = head?.title || 'Free TikTok Video Downloader – HD, No Watermark | ClipSaver'
  const description =
    head?.description ||
    'Download TikTok videos in HD MP4, save photo slideshows, or convert TikTok to MP3. Free, fast, no app or signup needed. Works on iPhone, Android and PC.'
  const canonicalUrl = head?.canonicalUrl || 'https://clipsaver.app/'
  const ogType = head?.ogType || 'website'
  const siteName = head?.siteName || 'ClipSaver'

  lines.push(`<title>${escapeText(title)}</title>`)
  lines.push(`<meta name="description" content="${escapeAttr(description)}" />`)
  lines.push(`<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`)
  lines.push(`<meta property="og:type" content="${escapeAttr(ogType)}" />`)
  lines.push(`<meta property="og:site_name" content="${escapeAttr(siteName)}" />`)
  lines.push(`<meta property="og:title" content="${escapeAttr(title)}" />`)
  lines.push(`<meta property="og:description" content="${escapeAttr(description)}" />`)
  lines.push(`<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`)
  lines.push('<meta name="twitter:card" content="summary_large_image" />')
  lines.push(`<meta name="twitter:title" content="${escapeAttr(title)}" />`)
  lines.push(`<meta name="twitter:description" content="${escapeAttr(description)}" />`)

  const schemas = Array.isArray(head?.schemas) ? head.schemas : []
  for (const schema of schemas) {
    const safeJson = JSON.stringify(schema).replace(/</g, '\\u003c')
    lines.push(`<script type="application/ld+json" data-seo-managed="true">${safeJson}</script>`)
  }

  return lines.join('\n    ')
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf8')

  const serverEntryPath = path.join(ssrDir, 'entry-server.js')
  const { render } = await import(pathToFileURL(serverEntryPath).href)

  for (const route of ROUTES) {
    const { html, head } = render(route)
    const headMarkup = buildHeadMarkup(head)

    let pageHtml = template.replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      `<!--seo-head-start-->\n    ${headMarkup}\n    <!--seo-head-end-->`,
    )
    pageHtml = pageHtml.replace('<!--app-html-->', html)

    const outputPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html')

    fs.mkdirSync(path.dirname(outputPath), { recursive: true })
    fs.writeFileSync(outputPath, pageHtml, 'utf8')
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outputPath)}`)
  }

  fs.rmSync(ssrDir, { recursive: true, force: true })
  console.log(`Prerendering complete: ${ROUTES.length} routes written to dist/`)
}

prerender().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
