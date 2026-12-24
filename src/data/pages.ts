import { site } from './site.ts'

export type PageInfo = {
  path: string
  /** Shown in browser tabs, search results and shared links. */
  title: string
  /** One or two sentences for search results and shared links. */
  description: string
  /** Keep out of search results. */
  hidden?: boolean
}

/**
 * Whether search engines may list the site. While this is false, every page
 * asks not to be listed, but anyone with the link can still open it.
 */
export const listedInSearch = false

/** The instruction to search engines for one page. */
export function robotsFor(page: PageInfo, listed: boolean = listedInSearch) {
  return listed && !page.hidden ? 'index' : 'noindex'
}

/** What search engines and shared links say about each page. */
export const pages: PageInfo[] = [
  {
    path: '/',
    title: `${site.name} | Modern wood-fire restaurant in Accra`,
    description:
      'Dinner cooked over oak and embers. Ashlar is a fictional wood-fire restaurant in Accra, Ghana, created as a website demonstration by SULQEN.',
  },
  {
    path: '/menu',
    title: `Wood-fire menu | ${site.name}, Accra`,
    description:
      'Small plates, fish and meat over embers, sides, desserts and drinks, with vegan and gluten free choices. A sample menu for a fictional restaurant.',
  },
  {
    path: '/story',
    title: `Our story, built around a fire | ${site.name}`,
    description:
      'Flame, ember and ash: how a stone hearth shapes the cooking at Ashlar, a fictional wood-fire restaurant in Accra with an invented chef.',
  },
  {
    path: '/reservations',
    title: `Reservations demonstration | ${site.name}`,
    description:
      'Try the reservation form for Ashlar, a fictional restaurant in Accra. It is a demonstration, so nothing is sent and no table is booked.',
  },
  {
    path: '/design-system',
    title: `Design system | ${site.name}`,
    description:
      'The colours, type and components behind the Ashlar demonstration website.',
    hidden: true,
  },
]

export const notFoundPage: PageInfo = {
  path: '/404',
  title: `Page not found | ${site.name}`,
  description: 'This address doesn’t lead anywhere on the Ashlar website.',
  hidden: true,
}

/** Finds a page by its address, with or without a closing slash. */
export function findPage(address: string): PageInfo {
  const path = address.replace(/(.)\/+$/, '$1')
  return pages.find((page) => page.path === path) ?? notFoundPage
}
