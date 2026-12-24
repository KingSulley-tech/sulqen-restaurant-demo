import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { SiteFooter } from './SiteFooter.tsx'
import { SiteHeader } from './SiteHeader.tsx'
import { usePageInfo } from './usePageInfo.ts'

/** The frame around every page: header, page, footer. */
export function RootLayout() {
  usePageInfo()
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previous = useRef(location)

  // Start keyboard and screen-reader users where the link has taken them.
  useEffect(() => {
    if (previous.current === location) return
    const samePage = previous.current.pathname === location.pathname
    previous.current = location

    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: samePage && !calm ? 'smooth' : 'auto' })
      target.focus({ preventScroll: true })
    } else if (!samePage) {
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [location])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-ivory px-5 py-3 text-charcoal focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </>
  )
}
