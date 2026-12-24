import { PageMeta } from '../components/layout/PageMeta.tsx'
import { ReserveInvite } from '../sections/ReserveInvite.tsx'
import { Beginning } from '../sections/story/Beginning.tsx'
import { Chef } from '../sections/story/Chef.tsx'
import { Opening } from '../sections/story/Opening.tsx'
import { Philosophy } from '../sections/story/Philosophy.tsx'

export function StoryPage() {
  return (
    <>
      <PageMeta
        title="Our Story"
        description="How Ashlar, a fictional restaurant in Accra, was built around a stone hearth, and how its kitchen cooks with flame, ember and ash."
      />
      <Opening />
      <Beginning />
      <Philosophy />
      <Chef />
      <ReserveInvite title="Meet the hearth">
        Ask for a seat facing the fire. You’ll see the whole evening from there.
      </ReserveInvite>
    </>
  )
}
