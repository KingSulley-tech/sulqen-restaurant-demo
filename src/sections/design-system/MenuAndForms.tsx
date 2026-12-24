import { useState } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { DetailList } from '../../components/ui/DetailList.tsx'
import {
  SelectField,
  TextAreaField,
  TextField,
} from '../../components/ui/Field.tsx'
import { FilterGroup } from '../../components/ui/FilterGroup.tsx'
import { MenuRow } from '../../components/ui/MenuRow.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { diets, signatureDishes, suitsDiet } from '../../data/dishes.ts'
import { hours } from '../../data/site.ts'

export function MenuAndForms() {
  const [diet, setDiet] = useState('Any')
  const dishes = signatureDishes.filter((dish) => suitsDiet(dish, diet))

  return (
    <>
      <Section tone="ivory" labelledBy="menu-rows">
        <SectionHeading id="menu-rows" title="Menu and details">
          Rows and thin lines instead of boxes. Dietary labels use whole words,
          so nobody has to decode initials.
        </SectionHeading>
        <div className="grid gap-group lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-7">
            <FilterGroup
              label="Filter by diet"
              options={diets}
              selected={diet}
              onSelect={setDiet}
            />
            <ul className="mt-6">
              {dishes.map((dish) => (
                <MenuRow key={dish.name} dish={dish} />
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h3 className="mb-6 font-display text-heading">Opening hours</h3>
            <DetailList items={hours} />
          </div>
        </div>
      </Section>
      <Section tone="soot" labelledBy="forms">
        <SectionHeading id="forms" title="Forms">
          Labels stay visible while you type, targets suit a thumb, and an error
          says how to put things right.
        </SectionHeading>
        <form
          className="grid gap-6 md:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
          noValidate
        >
          <TextField label="Name" autoComplete="off" />
          <SelectField
            label="Guests"
            options={['2 guests', '3 guests', '4 guests', '5 guests']}
          />
          <TextField
            label="Email"
            hint="Only used to confirm your table"
            type="email"
            autoComplete="off"
            defaultValue="guest@example"
            error="Add the ending of the address, such as .com"
          />
          <TextField
            label="Occasion"
            hint="Optional"
            placeholder="A birthday, perhaps"
          />
          <div className="md:col-span-2">
            <TextAreaField label="Notes" hint="Optional" />
          </div>
          <div className="flex flex-col sm:flex-row md:col-span-2">
            <Button type="submit">Request this table</Button>
          </div>
        </form>
      </Section>
    </>
  )
}
