import { Button } from '../../components/ui/Button.tsx'
import { NavItem } from '../../components/ui/NavItem.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { TextLink } from '../../components/ui/TextLink.tsx'
import { navigation } from '../../data/site.ts'

const tones = [
  { name: 'On charcoal', className: 'tone-charcoal border border-joint' },
  { name: 'On soot', className: 'tone-soot' },
  { name: 'On ivory', className: 'tone-ivory' },
  { name: 'On ember', className: 'tone-ember' },
]

const links = [
  { label: 'Design system', path: '/design-system' },
  ...navigation.slice(1),
]

export function Actions() {
  return (
    <Section labelledBy="actions">
      <SectionHeading id="actions" title="Buttons and navigation">
        One primary button per view. On pale stone the fire is out, so the same
        button turns charcoal by itself. The ember surface is for one section
        per page: its main invitation.
      </SectionHeading>
      <ul className="grid gap-joint md:grid-cols-2">
        {tones.map(({ name, className }) => (
          <li
            key={name}
            className={`flex flex-col gap-8 p-6 md:p-10 ${className}`}
          >
            <h3 className="font-display text-subheading">{name}</h3>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button>Reserve a table</Button>
              <Button variant="secondary">View the menu</Button>
              <Button disabled>Fully booked</Button>
            </div>
            <p className="text-muted">
              Coming with a larger group?{' '}
              <TextLink to="/reservations">Plan a private dinner</TextLink>
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-group grid gap-group md:grid-cols-12 md:gap-x-12">
        <div className="hidden md:col-span-7 md:block">
          <h3 className="mb-6 font-display text-heading">Wide screens</h3>
          <nav aria-label="Wide screen example">
            <ul className="flex flex-wrap gap-x-8 border-b border-joint">
              {links.map(({ label, path }) => (
                <li key={path} className="-mb-px">
                  <NavItem to={path}>{label}</NavItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="md:col-span-5">
          <h3 className="mb-6 font-display text-heading">Phones</h3>
          <nav aria-label="Phone example" className="tone-soot shadow-float">
            <ul className="divide-y divide-joint">
              {links.map(({ label, path }) => (
                <li key={path}>
                  <NavItem to={path} layout="stacked">
                    {label}
                  </NavItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </Section>
  )
}
