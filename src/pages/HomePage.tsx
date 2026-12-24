import { PageMeta } from '../components/layout/PageMeta.tsx'
import { Dishes } from '../sections/home/Dishes.tsx'
import { Hero } from '../sections/home/Hero.tsx'
import { Night } from '../sections/home/Night.tsx'
import { Noon } from '../sections/home/Noon.tsx'
import { Reserve } from '../sections/home/Reserve.tsx'

/** Follows one evening: the fire, the embers, the dishes, the room, a seat. */
export function HomePage() {
  return (
    <>
      <PageMeta />
      <Hero />
      <Noon />
      <Dishes />
      <Night />
      <Reserve />
    </>
  )
}
