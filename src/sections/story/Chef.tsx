import { Photo } from '../../components/ui/Photo.tsx'
import { photos } from '../../data/photos.ts'

/** The fictional chef. The photo shows no face, and the caption says why. */
export function Chef() {
  return (
    <section
      aria-labelledby="chef-title"
      className="grid gap-joint pb-joint md:grid-cols-12"
    >
      <figure className="flex flex-col md:col-span-6">
        <div className="aspect-[4/5] md:aspect-auto md:min-h-[36rem] md:grow">
          <Photo
            photo={photos.cook}
            shape="fill"
            focus="70% 50%"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </figure>
      <div className="flex flex-col justify-between gap-group tone-soot py-section bleed-end pl-gutter md:col-span-6">
        <div>
          <h2 id="chef-title" className="font-display text-title">
            Esi Amanquah
          </h2>
          <p className="mt-3 text-lead text-muted">Chef and founder</p>
        </div>
        <blockquote className="max-w-[24ch] font-display text-heading text-balance">
          “My grandmother never owned a thermometer. She held her hand over the
          coals and counted.”
        </blockquote>
        <div className="max-w-[48ch] space-y-5 text-muted">
          <p>
            Esi learned to cook on a coal pot in her grandmother’s yard in
            Accra, then spent twelve years in restaurant kitchens abroad where
            the heat came from a dial.
          </p>
          <p>
            She came home to cook the first way again, with everything the
            second had taught her. She still sets the evening’s fire herself,
            and she still counts.
          </p>
          <p className="border-t border-joint pt-5 text-small">
            Esi is a fictional character, written for this demonstration. The
            photograph is a stock image.
          </p>
        </div>
      </div>
    </section>
  )
}
