import { DishCard } from '../../components/ui/DishCard.tsx'
import { Photo } from '../../components/ui/Photo.tsx'
import { Quote } from '../../components/ui/Quote.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { signatureDishes } from '../../data/dishes.ts'
import { photos } from '../../data/photos.ts'

export function Cards() {
  return (
    <Section labelledBy="cards">
      <SectionHeading id="cards" title="Cards and photos">
        Cards sit together like stones in a wall, and their joints never line
        up. On a phone they stack in a single column.
      </SectionHeading>
      <div className="courses">
        {signatureDishes.map((dish) => (
          <DishCard key={dish.name} dish={dish} />
        ))}
      </div>
      <div className="mt-section grid items-center gap-group md:grid-cols-12 md:gap-x-12">
        <div className="md:col-span-5">
          <Photo
            photo={photos.diningRoom}
            shape="portrait"
            sizes="(min-width: 768px) 38vw, 100vw"
          />
        </div>
        <div className="md:col-span-7">
          <Quote source="Sample review, written for this demonstration">
            You smell the oak before you see the door, and you remember it the
            next morning.
          </Quote>
        </div>
      </div>
    </Section>
  )
}
