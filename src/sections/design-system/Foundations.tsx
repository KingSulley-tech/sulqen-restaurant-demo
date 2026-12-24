import { Photo } from '../../components/ui/Photo.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { photos } from '../../data/photos.ts'

const spaces = [
  { name: 'Joint', use: 'Between blocks', className: 'w-joint' },
  { name: 'Gutter', use: 'Page edges', className: 'w-gutter' },
  { name: 'Group', use: 'Between groups', className: 'w-group' },
  { name: 'Section', use: 'Between sections', className: 'w-section' },
]

const shapes = [
  {
    name: 'Square',
    use: 'Blocks and photos',
    className: 'bg-block border border-joint',
  },
  {
    name: 'Eased by 2px',
    use: 'Buttons and fields',
    className: 'rounded-control border border-muted',
  },
  {
    name: 'Floating',
    use: 'Menus above the page',
    className: 'bg-block shadow-float',
  },
]

export function Foundations() {
  return (
    <Section labelledBy="foundations">
      <SectionHeading id="foundations" title="Space and shape">
        Depth comes from the tone of the stone, not from shadows. The only
        shadow belongs to things that truly float.
      </SectionHeading>
      <div className="grid gap-group md:grid-cols-2 md:gap-x-12">
        <ul>
          {spaces.map(({ name, use, className }) => (
            <li
              key={name}
              className="flex items-center justify-between gap-6 border-t border-joint py-5 last:border-b"
            >
              <div>
                <h3 className="font-display text-subheading">{name}</h3>
                <p className="text-muted">{use}</p>
              </div>
              <div aria-hidden="true" className={`h-10 bg-ash ${className}`} />
            </li>
          ))}
        </ul>
        <ul className="grid gap-6">
          {shapes.map(({ name, use, className }) => (
            <li key={name} className={`p-6 ${className}`}>
              <h3 className="font-display text-subheading">{name}</h3>
              <p className="text-muted">{use}</p>
            </li>
          ))}
        </ul>
      </div>
      <figure className="mt-section">
        <Photo
          photo={photos.embers}
          shape="wide"
          sizes="(min-width: 1440px) 1280px, 100vw"
        />
        <figcaption className="mt-4 max-w-[62ch] text-muted">
          Photographs are dark, warm and close, with square edges. Text sits
          beside them, never on top.
        </figcaption>
      </figure>
    </Section>
  )
}
