/**
 * The last step of "npm run build". Turns each page into its own HTML file, so
 * it appears before JavaScript starts and search engines can read it. Also
 * writes sitemap.xml and robots.txt.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const temporary = resolve('node_modules/.tmp/prerender')

/** Which component file each address downloads, to fetch it early. */
const pageFiles = {
  '/menu': 'src/pages/MenuPage.tsx',
  '/story': 'src/pages/StoryPage.tsx',
  '/reservations': 'src/pages/ReservationsPage.tsx',
  '/design-system': 'src/pages/DesignSystemPage.tsx',
}

// Netlify provides the site's address as URL. Without it, the tags that need
// a full address are left out.
const origin = process.env.URL?.replace(/\/+$/, '')

await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: temporary,
    emptyOutDir: true,
    manifest: false,
    copyPublicDir: false,
  },
})

const { notFoundPage, pages, renderHead, renderPage } = await import(
  pathToFileURL(resolve(temporary, 'entry-server.js')).href
)

let template = await readFile('dist/index.html', 'utf8')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
await rm('dist/.vite', { recursive: true })

/** The page's own code and the shared pieces it uses. */
function preloads(path) {
  const entry = manifest['index.html']
  const seen = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || chunk === entry || seen.has(chunk.file)) return
    seen.add(chunk.file)
    chunk.imports?.forEach(visit)
  }
  if (pageFiles[path]) {
    if (!manifest[pageFiles[path]]) throw new Error(`No code found for ${path}`)
    visit(pageFiles[path])
  }
  return [...seen]
    .map(
      (file) =>
        `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}">`,
    )
    .join('\n    ')
}

function fill(html, mark, text) {
  if (!html.includes(mark)) throw new Error(`index.html is missing ${mark}`)
  return html.replace(mark, () => text)
}

// The page is readable without JavaScript, so let the opening photo go first.
const script = '<script type="module"'
template = fill(template, script, `${script} fetchpriority="low"`)

for (const page of [...pages, notFoundPage]) {
  let html = fill(
    template,
    '<!-- page details -->',
    `${renderHead(page, origin)}\n    ${preloads(page.path)}`,
  )
  html = fill(
    html,
    '<div id="root"></div>',
    `<div id="root" data-page="${page.path}">${await renderPage(page)}</div>`,
  )
  const file = page.path === '/' ? 'dist/index.html' : `dist${page.path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const robots = ['User-agent: *', 'Allow: /']
if (origin) {
  const urls = pages
    .filter(({ hidden }) => !hidden)
    .map(({ path }) => `  <url><loc>${origin}${path}</loc></url>`)
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
  )
  robots.push('', `Sitemap: ${origin}/sitemap.xml`)
}
await writeFile('dist/robots.txt', `${robots.join('\n')}\n`)

console.log(
  `Wrote ${pages.length + 1} pages${origin ? ` for ${origin}` : '. URL is not set, so share images, structured data and the sitemap were left out'}.`,
)
