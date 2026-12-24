import { useRef, useState } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { FilterGroup } from '../../components/ui/FilterGroup.tsx'
import { MenuRow } from '../../components/ui/MenuRow.tsx'
import { Photo } from '../../components/ui/Photo.tsx'
import {
  allCourses,
  courses,
  diets,
  filterMenu,
  type Course,
} from '../../data/dishes.ts'

const courseNames = [allCourses, ...courses.map(({ name }) => name)]

type CourseSectionProps = { course: Course }

function CourseSection({ course }: CourseSectionProps) {
  const id = course.name.toLowerCase().replaceAll(' ', '-')

  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-16 gap-y-7 py-group first:pt-0 last:pb-0 lg:grid-cols-12"
    >
      <div className="lg:col-span-5">
        <h2 id={id} className="font-display text-title">
          {course.name}
        </h2>
        <p className="mt-3 max-w-[34ch] text-muted">{course.note}</p>
        {course.photo && (
          <div className="mt-7">
            <Photo
              photo={course.photo}
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>
        )}
      </div>
      <ul className="self-start lg:col-span-7">
        {course.dishes.map((dish) => (
          <MenuRow key={dish.name} dish={dish} />
        ))}
      </ul>
    </section>
  )
}

/** The menu with its two filters. The course filter stays within reach. */
export function MenuList() {
  const [courseName, setCourseName] = useState(allCourses)
  const [diet, setDiet] = useState('Any')
  const listRef = useRef<HTMLDivElement>(null)

  const shown = filterMenu(courseName, diet)
  const count = shown.reduce((total, { dishes }) => total + dishes.length, 0)

  function chooseCourse(name: string) {
    setCourseName(name)
    // When reading further down, return to where the new list begins.
    const list = listRef.current
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView()
  }

  return (
    <div className="tone-ivory pb-section">
      <div className="pt-group page-gutter pb-5">
        <div className="mx-auto max-w-page">
          <p aria-hidden="true" className="text-small text-muted">
            Dietary needs
          </p>
          <FilterGroup
            label="Dietary needs"
            options={diets}
            selected={diet}
            onSelect={setDiet}
          />
        </div>
      </div>
      <div className="sticky top-(--header-offset) z-30 border-b border-joint bg-surface page-gutter transition-[top] duration-300">
        <div className="mx-auto max-w-page">
          <FilterGroup
            label="Course"
            options={courseNames}
            selected={courseName}
            onSelect={chooseCourse}
            oneLine
          />
        </div>
      </div>
      <div ref={listRef} className="scroll-mt-28 pt-7 page-gutter">
        <div className="mx-auto max-w-page">
          <p
            aria-live="polite"
            className="mb-group text-small text-muted"
          >{`${count} ${count === 1 ? 'dish' : 'dishes'}. Sample prices in Ghana cedis.`}</p>
          {count === 0 ? (
            <div className="py-group">
              <p className="max-w-[24ch] font-display text-heading">
                Nothing in {courseName.toLowerCase()} suits that choice yet.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setCourseName(allCourses)
                    setDiet('Any')
                  }}
                >
                  Show the whole menu
                </Button>
              </div>
            </div>
          ) : (
            <div>
              {shown.map((course) => (
                <CourseSection key={course.name} course={course} />
              ))}
            </div>
          )}
          <p className="mt-group max-w-[62ch] text-muted">
            Everything is cooked around one open hearth, so we can’t promise
            that any dish is free from traces of nuts, shellfish or gluten. Tell
            us about allergies when you reserve.
          </p>
        </div>
      </div>
    </div>
  )
}
