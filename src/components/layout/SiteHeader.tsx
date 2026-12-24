import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { navigation, site } from '../../data/site.ts'
import { NavItem } from '../ui/NavItem.tsx'
import { MobileMenu } from './MobileMenu.tsx'

/** Steps aside while reading down the page and returns on the way back up. */
export function SiteHeader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let previous = window.scrollY
    function follow() {
      const position = window.scrollY
      const moved = position - previous
      previous = position
      if (position < 120) setHidden(false)
      else if (Math.abs(moved) > 4) setHidden(moved > 0)
    }
    window.addEventListener('scroll', follow, { passive: true })
    return () => window.removeEventListener('scroll', follow)
  }, [])

  // Lets bars that stick below the header follow it (see --header-offset).
  useEffect(() => {
    document.documentElement.dataset.header = hidden ? 'hidden' : 'shown'
  }, [hidden])

  return (
    <header
      className={`sticky top-0 z-40 tone-charcoal pt-[env(safe-area-inset-top)] page-gutter transition-transform duration-300 focus-within:translate-y-0 ${hidden ? '-translate-y-full' : ''}`}
    >
      <div className="mx-auto flex h-header max-w-page items-center justify-between gap-6">
        <Link
          to="/"
          aria-label={`${site.name}, home`}
          className="inline-flex min-h-11 items-center font-display text-wordmark"
        >
          {site.name}
        </Link>
        <div className="flex items-center gap-4 md:gap-9">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-9">
              {navigation.slice(1, 3).map(({ label, path }) => (
                <li key={path}>
                  <NavItem to={path}>{label}</NavItem>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            to="/reservations"
            className="group inline-flex min-h-11 items-center px-1"
          >
            <span className="underline decoration-accent decoration-1 underline-offset-[0.4em] group-hover:decoration-2">
              Reserve<span className="hidden md:inline"> a table</span>
            </span>
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
