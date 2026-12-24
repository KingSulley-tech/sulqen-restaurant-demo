import { FoundationPage } from '../components/layout/FoundationPage.tsx'
import { PageMeta } from '../components/layout/PageMeta.tsx'
import { site } from '../data/site.ts'

const palette = [
  { name: 'Charcoal', className: 'bg-charcoal' },
  { name: 'Soot', className: 'bg-soot' },
  { name: 'Ash', className: 'bg-ash' },
  { name: 'Ivory', className: 'bg-ivory' },
  { name: 'Ember', className: 'bg-ember' },
]

export function HomePage() {
  return (
    <>
      <PageMeta />
      <FoundationPage
        title={site.name}
        description="A modern wood-fire restaurant. This is the foundation preview: the colours, typefaces and page links are working, and the full homepage comes next."
      >
        <ul
          aria-label="Colour palette"
          className="grid grid-cols-5 gap-2 md:gap-4"
        >
          {palette.map(({ name, className }) => (
            <li key={name} className="text-xs text-ash md:text-sm">
              <div
                className={`mb-3 h-20 border border-ivory/15 md:h-28 ${className}`}
              />
              {name}
            </li>
          ))}
        </ul>
      </FoundationPage>
    </>
  )
}
