import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { contact, hours, navigation, site, social } from '../../data/site.ts'
import { DetailList } from '../ui/DetailList.tsx'

const linkStyle =
  'inline-flex min-h-11 items-center underline decoration-transparent decoration-1 underline-offset-[0.3em] transition-colors hover:decoration-accent'

type FooterGroupProps = {
  title: string
  className: string
  children: ReactNode
}

function FooterGroup({ title, className, children }: FooterGroupProps) {
  return (
    <div className={className}>
      <h3 className="mb-3 font-display text-subheading">{title}</h3>
      {children}
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="tone-charcoal pt-section page-gutter pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-page">
        <h2 className="sr-only">Visit and contact</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="col-span-2 lg:col-span-3">
            <p className="font-display text-title">{site.name}</p>
            <address className="mt-5 text-muted not-italic">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="mt-4 block">{contact.phone}</span>
              <span className="block">{contact.email}</span>
            </address>
            <p className="mt-4 text-small text-muted">
              Placeholder contact details
            </p>
          </div>
          <FooterGroup title="Hours" className="col-span-2 lg:col-span-5">
            <DetailList items={hours} />
          </FooterGroup>
          <FooterGroup title="Explore" className="lg:col-span-2">
            <nav aria-label="Footer">
              <ul>
                {navigation.map(({ label, path }) => (
                  <li key={path}>
                    <Link to={path} className={linkStyle}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </FooterGroup>
          <FooterGroup title="Follow" className="lg:col-span-2">
            <ul>
              {social.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={linkStyle}
                  >
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-small text-muted">Placeholder links</p>
          </FooterGroup>
        </div>
        <div className="mt-group flex flex-col gap-2 border-t border-joint pt-6 text-small text-muted md:flex-row md:justify-between">
          <p>Ashlar is a fictional restaurant, created as a demonstration.</p>
          <p>Designed and built by SULQEN Creative Technology Studio</p>
        </div>
      </div>
    </footer>
  )
}
