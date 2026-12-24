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
              <a
                href={contact.phone.href}
                className={`mt-3 text-ink ${linkStyle}`}
              >
                {contact.phone.label}
              </a>
              <br />
              <a href={contact.email.href} className={`text-ink ${linkStyle}`}>
                {contact.email.label}
              </a>
            </address>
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
          </FooterGroup>
        </div>
        <div className="mt-group flex flex-col gap-2 border-t border-joint pt-6 text-small text-muted md:flex-row md:justify-between">
          <p>
            Ashlar is a fictional restaurant. Its contact details are invented.
          </p>
          <p>Designed and built by SULQEN Creative Technology Studio</p>
        </div>
      </div>
    </footer>
  )
}
