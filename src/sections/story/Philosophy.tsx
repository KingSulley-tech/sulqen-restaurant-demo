import { DetailList } from '../../components/ui/DetailList.tsx'
import { Photo } from '../../components/ui/Photo.tsx'
import { Section, SectionHeading } from '../../components/ui/Section.tsx'
import { photos, type PhotoSource } from '../../data/photos.ts'

type Stage = {
  name: string
  text: string
  photo: PhotoSource
  focus?: string
}

const stages: Stage[] = [
  {
    name: 'Flame',
    text: 'Bright, fast and hard to argue with. We use it for a minute at a time: to blister a pepper, crisp a skin or set the edge of a steak.',
    photo: photos.hearth,
    focus: '50% 60%',
  },
  {
    name: 'Ember',
    text: 'Where most of the cooking happens. Embers give a deep, level heat, and the cook sets it by hand, raking them closer or letting them breathe.',
    photo: photos.embers,
    focus: '72% 50%',
  },
  {
    name: 'Ash',
    text: 'The quietest heat of all. Whole yams go under it in the late afternoon and come out hours later, soft and faintly sweet.',
    photo: photos.ash,
  },
]

const woods = [
  {
    term: 'Barrel oak',
    detail: 'Old rum casks, split into staves. Slow, for meat',
  },
  {
    term: 'Mango wood',
    detail: 'From orchard prunings. Light and sweet, for fish',
  },
  {
    term: 'Coconut husk',
    detail: 'A quick, fierce heat, for prawns and plantain',
  },
]

/** How the kitchen cooks: the life of a fire, then the fuels it burns. */
export function Philosophy() {
  return (
    <Section labelledBy="philosophy-title">
      <SectionHeading id="philosophy-title" title="One fire, three heats">
        There is no gas in the kitchen. Everything is cooked by a fire at some
        point in its life, and the skill is knowing which point.
      </SectionHeading>
      <ul className="grid gap-joint md:grid-cols-3">
        {stages.map(({ name, text, photo, focus }) => (
          <li key={name} className="bg-block">
            <Photo
              photo={photo}
              focus={focus}
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <div className="p-5 pb-7 md:p-7">
              <h3 className="font-display text-heading">{name}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-section grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <h3 className="max-w-[16ch] font-display text-heading lg:col-span-5">
          The wood is an ingredient, so we choose it like one
        </h3>
        <div className="lg:col-span-7">
          <DetailList items={woods} />
        </div>
      </div>
    </Section>
  )
}
