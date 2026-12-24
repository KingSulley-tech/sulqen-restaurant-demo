import { Photo } from '../../components/ui/Photo.tsx'
import { Quote } from '../../components/ui/Quote.tsx'
import { photos } from '../../data/photos.ts'

/** The story ends: the room after dark. */
export function Night() {
  return (
    <section
      aria-labelledby="night-title"
      className="grid gap-joint pb-joint md:grid-cols-12"
    >
      <div className="aspect-[4/5] md:order-last md:col-span-6 md:aspect-auto lg:col-span-7">
        <Photo
          photo={photos.diningRoom}
          shape="fill"
          focus="50% 78%"
          sizes="(min-width: 768px) 58vw, 100vw"
        />
      </div>
      <div className="flex flex-col justify-between gap-section tone-soot py-section pr-gutter bleed-start md:col-span-6 lg:col-span-5">
        <div>
          <h2 id="night-title" className="font-display text-title">
            Stay until it burns down
          </h2>
          <p className="mt-6 max-w-[40ch] text-lead text-muted">
            The lamps are low, the tables are heavy oak, and nobody needs yours
            back by nine.
          </p>
        </div>
        <Quote source="Sample review, written for this demonstration">
          You smell the oak before you see the door, and you remember it the
          next morning.
        </Quote>
      </div>
    </section>
  )
}
