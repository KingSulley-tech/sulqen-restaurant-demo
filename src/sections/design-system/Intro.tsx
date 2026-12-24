import { NavItem } from '../../components/ui/NavItem.tsx'
import { Photo } from '../../components/ui/Photo.tsx'
import { photos } from '../../data/photos.ts'

export function Intro() {
  return (
    <header className="grid md:min-h-svh md:grid-cols-12">
      <div className="flex flex-col justify-between gap-section py-8 page-gutter md:col-span-7 md:py-12">
        <p>
          <NavItem to="/">Back to the site</NavItem>
        </p>
        <div>
          <h1 className="font-display text-display">Ashlar</h1>
          <p className="mt-8 max-w-[34ch] text-lead text-muted">
            Ashlar is stone cut square and laid with fine joints. The design
            follows the same rule: square blocks, thin joints, and one live
            ember.
          </p>
        </div>
      </div>
      <div className="aspect-[4/5] md:col-span-5 md:aspect-auto">
        <Photo
          photo={photos.hearth}
          shape="fill"
          sizes="(min-width: 768px) 42vw, 100vw"
          priority
        />
      </div>
    </header>
  )
}
