import type { ReactNode } from 'react'
import { NavLink } from 'react-router'

type NavItemProps = {
  to: string
  children: ReactNode
  /** inline: header on wide screens. stacked: full-height phone menu. */
  layout?: 'inline' | 'stacked'
  onClick?: () => void
}

const layouts = {
  inline:
    'inline-flex min-h-11 items-center border-b-2 border-transparent text-body text-muted hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink',
  stacked:
    'flex min-h-16 items-center border-l-2 border-transparent px-5 pt-1 font-display text-heading text-ink active:bg-block aria-[current=page]:border-accent',
}

/** A navigation link. The page you are on is marked with a line of ember. */
export function NavItem({
  to,
  children,
  layout = 'inline',
  onClick,
}: NavItemProps) {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
      className={`transition-colors ${layouts[layout]}`}
    >
      {children}
    </NavLink>
  )
}
