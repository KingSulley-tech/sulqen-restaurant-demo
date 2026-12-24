const weekdayTimes = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00']
const weekendTimes = [...weekdayTimes, '20:30', '21:00']

/** How many days ahead a table can be requested. */
export const bookingWindow = 90

export const guestOptions = Array.from({ length: 12 }, (_, index) =>
  index === 0 ? '1 guest' : `${index + 1} guests`,
)

const dayName = new Intl.DateTimeFormat('en-GB', { weekday: 'long' })
const dayAndMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
})

function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/** Turns a date into the form that date inputs use, e.g. "2027-01-08". */
function toValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function fromValue(value: string) {
  const [year = 0, month = 1, day = 1] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** e.g. "Friday 8 January" */
export function describeDay(value: string) {
  const date = fromValue(value)
  return `${dayName.format(date)} ${dayAndMonth.format(date)}`
}

/** The tables offered on a day. Empty when the restaurant is closed. */
export function timesOn(value: string) {
  const weekday = fromValue(value).getDay()
  if (weekday === 0 || weekday === 1) return []
  return weekday >= 5 ? weekendTimes : weekdayTimes
}

/** Tables open from tomorrow until the end of the booking window. */
export function bookingRange(today: Date) {
  return {
    first: toValue(addDays(today, 1)),
    last: toValue(addDays(today, bookingWindow)),
  }
}

/** The next days the restaurant is open, starting tomorrow. */
export function openDays(today: Date, count: number) {
  const days: { value: string; label: string }[] = []
  for (let ahead = 1; days.length < count; ahead++) {
    const value = toValue(addDays(today, ahead))
    if (timesOn(value).length > 0) {
      days.push({ value, label: describeDay(value) })
    }
  }
  return days
}
