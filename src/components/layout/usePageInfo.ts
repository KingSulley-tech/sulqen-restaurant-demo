import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { findPage } from '../../data/pages.ts'

/**
 * Keeps the tab's title and the page's details right as visitors move around.
 * The details of the first page are already in its HTML (see entry-server).
 */
export function usePageInfo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = findPage(pathname)
    const set = (selector: string, attribute: string, value: string) =>
      document.querySelector(selector)?.setAttribute(attribute, value)

    document.title = page.title
    set('meta[name="description"]', 'content', page.description)
    set('meta[name="robots"]', 'content', page.hidden ? 'noindex' : 'index')
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    if (canonical) canonical.href = new URL(page.path, canonical.href).href
  }, [pathname])
}
