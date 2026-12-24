import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { SelectField } from '../../components/ui/Field.tsx'
import { openDays } from '../../data/booking.ts'

const guestOptions = [
  '1 guest',
  '2 guests',
  '3 guests',
  '4 guests',
  '5 guests',
  '6 guests',
]

/** A working demonstration: it confirms the choice but books nothing. */
export function ReserveForm() {
  const [days] = useState(() => openDays(new Date(), 20))
  const [guests, setGuests] = useState('2 guests')
  const [dayValue, setDayValue] = useState(days[0]?.value)
  const [chosenTime, setChosenTime] = useState('19:00')
  const [confirmed, setConfirmed] = useState(false)
  const resultRef = useRef<HTMLElement>(null)

  const day = days.find(({ value }) => value === dayValue) ?? days[0]
  const times = day?.times ?? []
  // A late weekend time may not exist on the newly chosen day.
  const time = times.includes(chosenTime) ? chosenTime : (times.at(-1) ?? '')

  useEffect(() => {
    if (confirmed) resultRef.current?.focus()
  }, [confirmed])

  function confirm(event: FormEvent) {
    event.preventDefault()
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <section
        ref={resultRef}
        tabIndex={-1}
        aria-label="Your table"
        className="border-y border-joint py-8 outline-none"
      >
        <h3 className="font-display text-heading">
          {day?.label}, {time}, {guests}
        </h3>
        <p className="mt-3 max-w-[44ch]">
          That’s how your table would look. This is a demonstration, so nothing
          has been booked.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row">
          <Button variant="secondary" onClick={() => setConfirmed(false)}>
            Change the details
          </Button>
        </div>
      </section>
    )
  }

  return (
    <form onSubmit={confirm} className="grid grid-cols-2 gap-x-4 gap-y-5">
      <div className="col-span-2">
        <SelectField
          label="Evening"
          options={days}
          value={day?.value}
          onChange={(event) => setDayValue(event.target.value)}
        />
      </div>
      <SelectField
        label="Time"
        options={times}
        value={time}
        onChange={(event) => setChosenTime(event.target.value)}
      />
      <SelectField
        label="Guests"
        options={guestOptions}
        value={guests}
        onChange={(event) => setGuests(event.target.value)}
      />
      <div className="col-span-2 mt-2 flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
        <Button type="submit">Reserve this table</Button>
        <p className="text-small">Demonstration only. No booking is made.</p>
      </div>
    </form>
  )
}
