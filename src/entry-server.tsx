import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router'
import sansFont from './assets/fonts/instrument-sans.woff2'
import displayFont from './assets/fonts/newsreader.woff2'
import {
  listedInSearch,
  notFoundPage,
  pages,
  robotsFor,
  type PageInfo,
} from './data/pages.ts'
import { site } from './data/site.ts'
import { structuredData } from './data/structured-data.ts'
import { routes } from './routes.tsx'

// Used by scripts/prerender.js, while building, to write each page's HTML.
export { listedInSearch, notFoundPage, pages }

const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')

const meta = (kind: 'name' | 'property', key: string, content: string) =>
  `<meta ${kind}="${key}" content="${escape(content)}" />`

/** Everything in <head> that differs between pages. */
export function renderHead(page: PageInfo, origin?: string) {
  const tags = [
    `<title>${escape(page.title)}</title>`,
    meta('name', 'description', page.description),
    meta('name', 'robots', robotsFor(page)),
    ...[displayFont, sansFont].map(
      (href) =>
        `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />`,
    ),
  ]
  if (page === notFoundPage) return tags.join('\n    ')

  tags.push(
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:locale', 'en_GB'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('name', 'twitter:card', 'summary_large_image'),
  )

  // These need the site's full address, which is known once it is hosted.
  if (origin) {
    const url = `${origin}${page.path}`
    const image = `${origin}/share.jpg`
    const data = JSON.stringify(structuredData(page, origin, image))
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      meta('property', 'og:url', url),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta(
        'property',
        'og:image:alt',
        'The name Ashlar beside tall flames on a stone hearth',
      ),
      `<script type="application/ld+json">${data.replaceAll('<', '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}

/** The page itself, as HTML that can be read before JavaScript starts. */
export async function renderPage({ path }: PageInfo) {
  const { query, dataRoutes } = createStaticHandler(routes)
  const context = await query(new Request(`http://localhost${path}`))
  if (context instanceof Response) throw new Error(`${path} did not render`)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider
        router={createStaticRouter(dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </StrictMode>,
  )
}
