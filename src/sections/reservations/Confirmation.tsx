import { useEffect, useRef } from 'react'
import { Button, ButtonLink } from '../../components/ui/Button.tsx'
import { DetailList } from '../../components/ui/DetailList.tsx'
import { describeDay } from '../../data/booking.ts'
import type { Enquiry } from '../../data/enquiry.ts'

type ConfirmationProps = {
  enquiry: Enquiry
  onChange: () => void
}

export function Confirmation({ enquiry, onChange }: ConfirmationProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    ref.current?.scrollIntoView()
  }, [])

  const items = [
    { term: 'Date', detail: describeDay(enquiry.date) },
    { term: 'Time', detail: enquiry.time },
    { term: 'Table for', detail: enquiry.guests },
    { term: 'Name', detail: enquiry.name.trim() },
    { term: 'Email', detail: enquiry.email.trim() },
    { term: 'Phone', detail: enquiry.phone.trim() },
    { term: 'Occasion', detail: enquiry.occasion },
    { term: 'Requests', detail: enquiry.notes.trim() || 'None' },
  ]

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby="confirmation-title"
      className="scroll-mt-24 outline-none"
    >
      <h2 id="confirmation-title" className="font-display text-title">
        Your demo enquiry is complete
      </h2>
      <p className="mt-5 max-w-[44ch] text-lead">
        This is a demonstration, so no table has been booked and nothing was
        sent. At a real restaurant, you would now wait for a reply to confirm
        these details.
      </p>
      <div className="mt-group">
        <DetailList items={items} />
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/menu">See the menu</ButtonLink>
        <Button variant="secondary" onClick={onChange}>
          Change the details
        </Button>
      </div>
    </section>
  )
}
