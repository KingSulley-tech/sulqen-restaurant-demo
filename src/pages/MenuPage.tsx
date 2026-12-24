import { PageMeta } from '../components/layout/PageMeta.tsx'
import { Photo } from '../components/ui/Photo.tsx'
import { photos } from '../data/photos.ts'
import { MenuList } from '../sections/menu/MenuList.tsx'
import { ReserveInvite } from '../sections/ReserveInvite.tsx'

export function MenuPage() {
  return (
    <>
      <PageMeta
        title="Menu"
        description="The menu at Ashlar, a fictional wood-fire restaurant in Accra: small plates, fish and meat over embers, sides, desserts and drinks."
      />
      <div className="grid gap-joint pb-joint lg:grid-cols-12">
        <div className="flex flex-col justify-end pt-group pr-gutter pb-group bleed-start lg:col-span-7 lg:pt-section">
          <h1 className="font-display text-display">Menu</h1>
          <p className="mt-5 max-w-[40ch] text-lead text-muted lg:mt-8">
            Fish from the coast, vegetables from nearby farms, and one fire for
            all of it. The list changes with the season.
          </p>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <Photo
            photo={photos.mushrooms}
            shape="fill"
            sizes="(min-width: 1024px) 42vw, 1px"
          />
        </div>
      </div>
      <MenuList />
      <ReserveInvite title="Come hungry">
        The hearth seats fill first. Choose an evening, and tell us about any
        allergies when you do.
      </ReserveInvite>
    </>
  )
}
