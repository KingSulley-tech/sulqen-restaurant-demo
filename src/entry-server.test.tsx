import { describe, expect, it } from 'vitest'
import { findPage, notFoundPage, pages, robotsFor } from './data/pages.ts'
import { renderHead, renderPage } from './entry-server.tsx'

const origin = 'https://ashlar.example'

function readHead(path: string, address?: string) {
  const head = new DOMParser().parseFromString(
    renderHead(findPage(path), address),
    'text/html',
  ).head
  const data = head.querySelector('script')?.textContent
  return {
    head,
    data: data ? (JSON.parse(data) as { '@graph': object[] }) : undefined,
    content: (key: string) =>
      head
        .querySelector(`meta[name="${key}"], meta[property="${key}"]`)
        ?.getAttribute('content'),
  }
}

describe('page details', () => {
  it('gives every page its own title and a description that fits', () => {
    expect(new Set(pages.map(({ title }) => title)).size).toBe(pages.length)
    for (const { title, description } of pages) {
      expect(title.length).toBeLessThanOrEqual(60)
      expect(description.length).toBeLessThanOrEqual(160)
    }
  })

  it('says the restaurant is fictional on every page people can find', () => {
    for (const { description } of pages.filter(({ hidden }) => !hidden)) {
      expect(description).toContain('fictional')
    }
  })

  it('finds a page with or without a closing slash', () => {
    expect(findPage('/menu/')).toBe(findPage('/menu'))
    expect(findPage('/')).toBe(pages[0])
    expect(findPage('/nowhere')).toBe(notFoundPage)
  })

  it('gives shared links a full address and picture', () => {
    const { head, content } = readHead('/menu', origin)
    expect(content('og:url')).toBe(`${origin}/menu`)
    expect(content('og:image')).toBe(`${origin}/share.jpg`)
    expect(head.querySelector('link[rel="canonical"]')?.outerHTML).toContain(
      `${origin}/menu`,
    )
  })

  it('leaves out full addresses when the site has none yet', () => {
    const { head, data, content } = readHead('/menu')
    expect(content('og:title')).toBeTruthy()
    expect(content('og:url')).toBeUndefined()
    expect(data).toBeUndefined()
    expect(head.innerHTML).not.toContain('undefined')
  })

  it('asks search engines not to list any page for now', () => {
    for (const { path } of [...pages, notFoundPage]) {
      expect(readHead(path).content('robots')).toBe('noindex')
    }
  })

  it('keeps the guide and missing pages hidden once search is allowed', () => {
    expect(robotsFor(findPage('/story'), true)).toBe('index')
    expect(robotsFor(findPage('/design-system'), true)).toBe('noindex')
    expect(robotsFor(notFoundPage, true)).toBe('noindex')
  })
})

describe('structured data', () => {
  it('describes the restaurant without stating invented facts', () => {
    const { data } = readHead('/', origin)
    const restaurant = data?.['@graph'].find(
      (part) => '@type' in part && part['@type'] === 'Restaurant',
    )
    expect(restaurant).toMatchObject({ acceptsReservations: false })
    expect(JSON.stringify(restaurant)).toContain('fictional')
    for (const claim of [
      'address',
      'telephone',
      'email',
      'openingHours',
      'aggregateRating',
      'review',
      'priceRange',
      'sameAs',
    ]) {
      expect(restaurant).not.toHaveProperty(claim)
    }
  })

  it('lists the whole menu on the menu page only', () => {
    expect(JSON.stringify(readHead('/menu', origin).data)).toContain(
      'Hearth jollof',
    )
    expect(JSON.stringify(readHead('/', origin).data)).not.toContain(
      'Hearth jollof',
    )
  })
})

describe('ready-made HTML', () => {
  it.each([...pages, notFoundPage])('$path has its heading', async (page) => {
    expect(await renderPage(page)).toMatch(/<h1[ >]/)
  })

  it('cannot send a form before JavaScript is ready', async () => {
    for (const path of ['/', '/reservations']) {
      const html = await renderPage(findPage(path))
      expect(html).toMatch(/<button[^>]* disabled=""/)
    }
  })
  it('marks the location and opening hours as made up', async () => {
    for (const page of [...pages, notFoundPage]) {
      const html = await renderPage(page)
      expect(html).toContain('Accra, Ghana (fictional location)')
      expect(html).toContain('Sample hours')
      expect(html).not.toContain('Quarry Lane')
    }
  })
})
