import { Photo } from '../../components/ui/Photo.tsx'
import { photos } from '../../data/photos.ts'

export function Opening() {
  return (
    <header>
      <div className="pt-group page-gutter pb-group lg:pt-section">
        <div className="mx-auto grid max-w-page gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className="font-display text-display lg:col-span-7">
            Built around a fire
          </h1>
          <p className="max-w-[38ch] text-lead text-muted lg:col-span-5">
            Before Ashlar had a door, a menu or a name, it had a hearth. The
            rest of the restaurant was drawn around it.
          </p>
        </div>
      </div>
      <Photo
        photo={photos.firewood}
        shape="wide"
        sizes="(min-width: 768px) 100vw, 75vw"
        priority
      />
    </header>
  )
}
