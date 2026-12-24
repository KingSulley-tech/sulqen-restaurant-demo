import { Photo } from '../../components/ui/Photo.tsx'
import { TextLink } from '../../components/ui/TextLink.tsx'
import { photos } from '../../data/photos.ts'

/** The story begins: lighting the fire. */
export function Noon() {
  return (
    <section
      aria-labelledby="noon-title"
      className="grid gap-joint pt-joint md:grid-cols-12"
    >
      <div className="aspect-[4/3] md:col-span-5 md:aspect-auto">
        <Photo
          photo={photos.embers}
          shape="fill"
          focus="72% 50%"
          sizes="(min-width: 768px) 70vw, 100vw"
        />
      </div>
      <div className="tone-ivory py-section bleed-end pl-gutter md:col-span-7">
        <h2
          id="noon-title"
          className="max-w-[11ch] font-display text-title lg:text-display"
        >
          The fire is lit at noon
        </h2>
        <div className="mt-group max-w-[46ch] space-y-5 lg:ml-auto">
          <p className="text-lead">
            Five hours before the first guest sits down, we stack split oak on
            the hearth and let it burn.
          </p>
          <p className="text-muted">
            The flames are the loud part. The useful part is what they leave
            behind, a deep and even bed of embers. Everything on the menu meets
            it somehow, even the butter.
          </p>
          <p>
            <TextLink to="/story">Read our story</TextLink>
          </p>
        </div>
      </div>
    </section>
  )
}
