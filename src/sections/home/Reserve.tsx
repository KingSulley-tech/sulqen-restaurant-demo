import { contact } from '../../data/site.ts'
import { ReserveForm } from './ReserveForm.tsx'

/** The one live ember: the only large area of this colour on the page. */
export function Reserve() {
  return (
    <section
      id="reserve"
      tabIndex={-1}
      aria-labelledby="reserve-title"
      className="tone-ember py-section page-gutter outline-none"
    >
      <div className="mx-auto grid max-w-page gap-group lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-6">
          <h2
            id="reserve-title"
            className="max-w-[10ch] font-display text-display"
          >
            Sit close to the fire
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-8 lg:col-span-6">
          <p className="max-w-[44ch] text-lead">
            Choose an evening and we’ll keep a table warm. For seven or more,
            call us on{' '}
            <a
              href={contact.phone.href}
              className="whitespace-nowrap underline underline-offset-[0.3em]"
            >
              {contact.phone.label}
            </a>
            .
          </p>
          <ReserveForm />
        </div>
      </div>
    </section>
  )
}
