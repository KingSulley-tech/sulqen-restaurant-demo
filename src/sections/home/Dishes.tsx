import { ButtonLink } from '../../components/ui/Button.tsx'
import { DishCard } from '../../components/ui/DishCard.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { signatureDishes } from '../../data/dishes.ts'

/** The story continues: what the embers cook. */
export function Dishes() {
  return (
    <Section labelledBy="dishes-title">
      <SectionHeading id="dishes-title" title="By evening, embers">
        Four dishes that show what a quiet fire can do. The rest of the menu
        follows the season.
      </SectionHeading>
      <div className="courses">
        {signatureDishes.map((dish) => (
          <DishCard key={dish.name} dish={dish} />
        ))}
      </div>
      <div className="mt-group flex flex-col sm:flex-row">
        <ButtonLink to="/menu" variant="secondary">
          See the full menu
        </ButtonLink>
      </div>
    </Section>
  )
}
