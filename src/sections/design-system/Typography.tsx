import { Section, SectionHeading } from '../../components/ui/Section.tsx'

const styles = [
  {
    name: 'Display',
    use: 'Once, on the homepage',
    className: 'font-display text-display text-balance',
    sample: 'Cooked over oak',
  },
  {
    name: 'Title',
    use: 'Pages and sections',
    className: 'font-display text-title',
    sample: 'The fire is lit at noon',
  },
  {
    name: 'Heading',
    use: 'Groups and reviews',
    className: 'font-display text-heading',
    sample: 'From the hearth, for the table',
  },
  {
    name: 'Subheading',
    use: 'Dishes and prices',
    className: 'font-display text-subheading',
    sample: 'Fire-roasted mushrooms, aged cheese',
  },
  {
    name: 'Lead',
    use: 'Introductions',
    className: 'max-w-[44ch] text-lead',
    sample:
      'One hearth, one long evening, and a menu that changes with the wood.',
  },
  {
    name: 'Body',
    use: 'Everything else',
    className: 'max-w-[62ch] text-body',
    sample:
      'Oak burns slowly and evenly, so it gives a steady heat for meat. Fruit wood is lighter and suits fish and vegetables. The kitchen keeps both beside the hearth.',
  },
  {
    name: 'Small',
    use: 'Notes and labels',
    className: 'text-small',
    sample: 'Please tell us about any allergies when you book.',
  },
]

export function Typography() {
  return (
    <Section tone="ivory" labelledBy="typography">
      <SectionHeading id="typography" title="Typography">
        Newsreader, a serif, carries names and headings. Instrument Sans does
        the explaining. Every size grows smoothly from phone to desktop.
      </SectionHeading>
      <dl>
        {styles.map(({ name, use, className, sample }) => (
          <div
            key={name}
            className="grid gap-x-12 gap-y-4 border-t border-joint py-7 md:grid-cols-12 md:py-10"
          >
            <dt className="flex justify-between gap-4 md:col-span-3 md:block">
              <span className="block font-medium">{name}</span>
              <span className="block text-muted">{use}</span>
            </dt>
            <dd className={`md:col-span-9 ${className}`}>{sample}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
