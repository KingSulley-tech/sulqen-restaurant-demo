import { Section, SectionHeading } from '../../components/ui/Section.tsx'

const colours = [
  {
    name: 'Charcoal',
    hex: '#171513',
    use: 'The main surface',
    className:
      'col-span-6 md:col-span-7 bg-charcoal text-ivory border border-joint',
  },
  {
    name: 'Ivory',
    hex: '#F3ECE0',
    use: 'Text, and pale sections',
    className: 'col-span-4 md:col-span-5 bg-ivory text-charcoal',
  },
  {
    name: 'Ember',
    hex: '#E0703F',
    use: 'Actions, and where you are',
    className: 'col-span-2 md:col-span-3 bg-ember text-charcoal',
  },
  {
    name: 'Limestone',
    hex: '#E4DAC9',
    use: 'Blocks on ivory',
    className: 'col-span-3 md:col-span-5 bg-limestone text-charcoal',
  },
  {
    name: 'Soot',
    hex: '#23201D',
    use: 'Blocks on charcoal',
    className: 'col-span-3 md:col-span-4 bg-soot text-ivory',
  },
  {
    name: 'Ash',
    hex: '#ABA298',
    use: 'Quiet text on dark',
    className: 'col-span-2 md:col-span-5 bg-ash text-charcoal',
  },
  {
    name: 'Smoke',
    hex: '#635B52',
    use: 'Quiet text on ivory',
    className: 'col-span-2 md:col-span-4 bg-smoke text-ivory',
  },
  {
    name: 'Deep ember',
    hex: '#9C3D15',
    use: 'Ember on ivory',
    className: 'col-span-2 md:col-span-3 bg-ember-deep text-ivory',
  },
]

export function Colour() {
  return (
    <Section labelledBy="colour">
      <SectionHeading id="colour" title="Colour">
        Dark stone, pale stone and one fire. Ember marks what you can act on,
        where you are, and what needs attention. It is never decoration.
      </SectionHeading>
      <ul className="grid grid-cols-6 gap-joint md:grid-cols-12">
        {colours.map(({ name, hex, use, className }) => (
          <li
            key={name}
            className={`flex min-h-36 flex-col justify-between gap-6 p-3 md:min-h-56 md:p-6 ${className}`}
          >
            <p className="font-display text-body leading-tight md:text-subheading">
              {name}
            </p>
            <p className="text-small">
              <span className="hidden md:block">{use}</span>
              {hex}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
