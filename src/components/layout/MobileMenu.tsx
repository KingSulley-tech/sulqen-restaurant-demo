import { useEffect, useRef, useState } from 'react'
import { contact, navigation, reserveLink, site } from '../../data/site.ts'
import { ButtonLink } from '../ui/Button.tsx'
import { NavItem } from '../ui/NavItem.tsx'

const iconButton =
  '-mr-2.5 inline-flex size-11 cursor-pointer items-center justify-center'

/**
 * The full-screen phone menu. It uses the browser's own dialog, which keeps
 * the keyboard inside, closes with Escape and returns focus to the button.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  function openMenu() {
    dialogRef.current?.showModal()
    setOpen(true)
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  // Close if the screen becomes wide enough for the full header.
  useEffect(() => {
    const wideScreen = window.matchMedia('(min-width: 48rem)')
    wideScreen.addEventListener('change', closeMenu)
    return () => wideScreen.removeEventListener('change', closeMenu)
  }, [])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openMenu}
        className={iconButton}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="w-6 stroke-current stroke-[1.5]"
        >
          <path d="M0 8.5h24M0 15.5h24" />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Navigation"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none tone-charcoal pt-[env(safe-area-inset-top)] page-gutter pb-[max(1.5rem,env(safe-area-inset-bottom))] opacity-0 transition-[opacity,display,overlay] transition-discrete open:flex open:flex-col open:opacity-100 starting:open:opacity-0"
      >
        <div className="flex h-header shrink-0 items-center justify-between">
          <p className="font-display text-wordmark">{site.name}</p>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
            className={iconButton}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-6 stroke-current stroke-[1.5]"
            >
              <path d="m3.5 3.5 17 17m0-17-17 17" />
            </svg>
          </button>
        </div>
        <nav aria-label="Phone" className="mt-6">
          <ul className="divide-y divide-joint border-y border-joint">
            {navigation.map(({ label, path }) => (
              <li key={path}>
                <NavItem to={path} layout="stacked" onClick={closeMenu}>
                  {label}
                </NavItem>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-6 pt-10">
          <p className="text-muted">
            Dinner, Tuesday to Saturday
            <br />
            <a
              href={contact.phone.href}
              className="inline-flex min-h-11 items-center text-ink"
            >
              {contact.phone.label}
            </a>
          </p>
          <ButtonLink {...reserveLink} onClick={closeMenu}>
            Reserve a table
          </ButtonLink>
        </div>
      </dialog>
    </div>
  )
}
