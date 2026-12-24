import type { ReactNode } from 'react'
import { NavLink } from 'react-router'
import { navigation } from '../../data/site.ts'

type FoundationPageProps = {
  title: string
  description: string
  children?: ReactNode
}

/** Temporary Stage 1 screen. Each page replaces it with its real design. */
export function FoundationPage({
  title,
  description,
  children,
}: FoundationPageProps) {
  return (
    <div className="flex min-h-svh flex-col justify-between gap-16 pt-6 page-gutter pb-10 md:pt-10">
      <nav aria-label="Main">
        <ul className="-mx-2 flex flex-wrap gap-x-2 md:gap-x-6">
          {navigation.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end
                className="inline-flex min-h-11 items-center px-2 text-ash underline-offset-8 transition-colors hover:text-ivory aria-[current=page]:text-ivory aria-[current=page]:underline aria-[current=page]:decoration-ember"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h1 className="font-display text-title">{title}</h1>
        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ash md:text-xl">
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}
