import { Photo } from '../../components/ui/Photo.tsx'
import { photos } from '../../data/photos.ts'

/** Where the restaurant and its name come from. */
export function Beginning() {
  return (
    <section
      aria-labelledby="beginning-title"
      className="grid gap-joint pt-joint md:grid-cols-12"
    >
      <div className="tone-ivory py-section pr-gutter bleed-start md:col-span-7">
        <h2 id="beginning-title" className="font-display text-title">
          Forty stones and no mortar
        </h2>
        <div className="mt-group max-w-[52ch] space-y-5">
          <p className="text-lead">
            The hearth came first: forty blocks of granite from a quarry outside
            Accra, cut so square that they hold each other up.
          </p>
          <p className="text-muted">
            Masons call that kind of work ashlar. The stones are plain, and the
            skill is in the joints, which should be too fine to notice. It
            seemed a good way to build a wall, and then a good way to run a
            kitchen.
          </p>
          <p className="text-muted">
            So the plates are simple and the joins are careful. Three or four
            things sit together, each cut to fit, with nothing added to hide a
            gap.
          </p>
        </div>
      </div>
      <div className="aspect-[4/5] md:col-span-5 md:aspect-auto">
        <Photo
          photo={photos.terracottaRoom}
          shape="fill"
          sizes="(min-width: 768px) 42vw, 100vw"
        />
      </div>
    </section>
  )
}
