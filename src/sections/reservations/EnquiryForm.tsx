import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import {
  SelectField,
  TextAreaField,
  TextField,
} from '../../components/ui/Field.tsx'
import { useOpenedAt } from '../../data/useOpenedAt.ts'
import { bookingRange, guestOptions, timesOn } from '../../data/booking.ts'
import {
  checkEnquiry,
  notesLimit,
  type Enquiry,
  type EnquiryErrors,
} from '../../data/enquiry.ts'

const occasions = ['None', 'Birthday', 'Anniversary', 'Business', 'Other']

type EnquiryFormProps = {
  initial: Enquiry
  onComplete: (enquiry: Enquiry) => void
}

/** Checks each answer when you leave it, and everything when you send. */
export function EnquiryForm({ initial, onComplete }: EnquiryFormProps) {
  const today = useOpenedAt()
  const [enquiry, setEnquiry] = useState(initial)
  const [visited, setVisited] = useState<Partial<Record<string, boolean>>>({})
  const [attempts, setAttempts] = useState(0)
  const formRef = useRef<HTMLFormElement>(null)

  const range = today && bookingRange(today)
  const times = timesOn(enquiry.date)
  const problems = today ? checkEnquiry(enquiry, today) : {}
  const problemCount = Object.keys(problems).length

  // After a failed attempt, go to the first answer that needs attention.
  useEffect(() => {
    if (attempts === 0) return
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus()
  }, [attempts])

  function update(field: keyof Enquiry, value: string) {
    setEnquiry((current) => {
      const next = { ...current, [field]: value }
      // Clear a time that isn't offered on the new date.
      if (field === 'date' && !timesOn(value).includes(next.time)) {
        next.time = ''
      }
      return next
    })
  }

  /** Everything a field needs to show, change and check its answer. */
  function bind(field: keyof Enquiry) {
    const errors: EnquiryErrors = attempts > 0 || visited[field] ? problems : {}
    return {
      name: field,
      value: enquiry[field],
      error: errors[field],
      onChange: (event: { target: { value: string } }) =>
        update(field, event.target.value),
      onBlur: () => setVisited((current) => ({ ...current, [field]: true })),
    }
  }

  function send(event: FormEvent) {
    event.preventDefault()
    if (problemCount > 0) setAttempts((count) => count + 1)
    else onComplete(enquiry)
  }

  return (
    <form ref={formRef} onSubmit={send} noValidate className="space-y-group">
      <fieldset className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-6">
        <legend className="mb-6 font-display text-heading">Your evening</legend>
        <div className="col-span-2">
          <TextField
            label="Date"
            hint="Dinner is served Tuesday to Saturday"
            type="date"
            min={range?.first}
            max={range?.last}
            required
            {...bind('date')}
          />
        </div>
        <SelectField
          label="Time"
          options={[
            {
              value: '',
              label: times.length > 0 ? 'Choose' : 'Date first',
            },
            ...times.map((time) => ({ value: time, label: time })),
          ]}
          required
          {...bind('time')}
        />
        <SelectField
          label="Guests"
          options={guestOptions}
          required
          {...bind('guests')}
        />
      </fieldset>
      <fieldset className="grid min-w-0 gap-x-4 gap-y-6 sm:grid-cols-2">
        <legend className="mb-6 font-display text-heading">Your details</legend>
        <div className="sm:col-span-2">
          <TextField
            label="Full name"
            autoComplete="name"
            maxLength={80}
            required
            {...bind('name')}
          />
        </div>
        <TextField
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={120}
          required
          {...bind('email')}
        />
        <TextField
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={24}
          required
          {...bind('phone')}
        />
      </fieldset>
      <fieldset className="grid min-w-0 gap-y-6">
        <legend className="mb-6 font-display text-heading">
          Anything else
        </legend>
        <SelectField
          label="Occasion (optional)"
          options={occasions}
          {...bind('occasion')}
        />
        <TextAreaField
          label="Allergies and requests (optional)"
          hint={`${notesLimit - enquiry.notes.length} characters left`}
          maxLength={notesLimit}
          {...bind('notes')}
        />
      </fieldset>
      <div>
        <p role="alert" className="mb-5 text-accent empty:hidden">
          {attempts > 0 && problemCount > 0
            ? `${problemCount} ${problemCount === 1 ? 'detail needs' : 'details need'} your attention above.`
            : ''}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button type="submit" waiting={!today}>
            Send demo enquiry
          </Button>
          <p className="text-small text-muted">
            Nothing is sent, saved or booked.
            <noscript> This form needs JavaScript.</noscript>
          </p>
        </div>
      </div>
    </form>
  )
}
