import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '../../components/ui/Button.tsx'
import { SelectField } from '../../components/ui/Field.tsx'
import { guestOptions, openDays, timesOn } from '../../data/booking.ts'
import { useOpenedAt } from '../../data/useOpenedAt.ts'

/** Starts an enquiry: the choices carry over to the Reservations page. */
export function ReserveForm() {
  const navigate = useNavigate()
  const today = useOpenedAt()
  const days = today ? openDays(today, 20) : []
  const [chosenDate, setChosenDate] = useState('')
  const [guests, setGuests] = useState('2 guests')
  const [chosenTime, setChosenTime] = useState('19:00')

  const date = chosenDate || (days[0]?.value ?? '')
  const times = timesOn(date)
  // A late weekend time may not exist on the newly chosen day.
  const time = times.includes(chosenTime) ? chosenTime : (times.at(-1) ?? '')

  function continueToDetails(event: FormEvent) {
    event.preventDefault()
    void navigate('/reservations', { state: { date, time, guests } })
  }

  return (
    <form
      onSubmit={continueToDetails}
      className="grid grid-cols-2 gap-x-4 gap-y-5"
    >
      <div className="col-span-2">
        <SelectField
          label="Evening"
          options={days}
          value={date}
          onChange={(event) => setChosenDate(event.target.value)}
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
        <Button type="submit" waiting={!today}>
          Continue
        </Button>
        <p className="text-small">
          Demonstration only. No booking is made.
          <noscript> This form needs JavaScript.</noscript>
        </p>
      </div>
    </form>
  )
}
