import type { ReactNode } from 'react'
import { navigation } from '../../data/site.ts'
import { NavItem } from '../ui/NavItem.tsx'

type FoundationPageProps = {
  title: string
  description: string
  children?: ReactNode
}

/** Temporary screen. Each page replaces it with its real design. */
export function FoundationPage({
  title,
  description,
  children,
}: FoundationPageProps) {
  return (
    <div className="flex min-h-svh flex-col justify-between gap-16 pt-6 page-gutter pb-10 md:pt-10">
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-5 md:gap-x-8">
          {navigation.map(({ label, path }) => (
            <li key={path}>
              <NavItem to={path}>{label}</NavItem>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h1 className="font-display text-title">{title}</h1>
        <p className="mt-6 max-w-[42ch] text-lead text-muted">{description}</p>
      </div>
      {children}
    </div>
  )
}
