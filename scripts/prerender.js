/**
 * The last step of "npm run build". Turns each page into its own HTML file, so
 * it appears before JavaScript starts and search engines can read it. Also
 * writes the instructions for search engines.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { headersFile } from './cloudflare-headers.js'

const temporary = resolve('node_modules/.tmp/prerender')

/** Which component file each address downloads, to fetch it early. */
const pageFiles = {
  '/menu': 'src/pages/MenuPage.tsx',
  '/story': 'src/pages/StoryPage.tsx',
  '/reservations': 'src/pages/ReservationsPage.tsx',
  '/design-system': 'src/pages/DesignSystemPage.tsx',
}

// Netlify provides the site's address as URL. On Cloudflare Pages it is a
// setting you add. Without it, the tags that need a full address are left out.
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

const { listedInSearch, notFoundPage, pages, renderHead, renderPage } =
  await import(pathToFileURL(resolve(temporary, 'entry-server.js')).href)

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

// Search engines must be able to open the pages to see that they ask not to be
// listed, so robots.txt always lets them in.
const robots = ['User-agent: *', 'Allow: /']
if (listedInSearch && origin) {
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

// Cloudflare Pages sets CF_PAGES while it builds. Netlify doesn't.
const headers = headersFile({
  listedInSearch,
  onCloudflare: process.env.CF_PAGES === '1',
})
if (headers) await writeFile('dist/_headers', headers)

console.log(
  listedInSearch
    ? 'Search engines may list this site.'
    : 'Search engines are asked not to list this site.',
)
console.log(
  `Wrote ${pages.length + 1} pages${origin ? ` for ${origin}` : '. URL is not set, so share images and structured data were left out'}.`,
)
