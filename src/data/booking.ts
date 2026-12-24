export type BookingDay = {
  /** Year, month and day, e.g. "2027-01-08". */
  value: string
  /** e.g. "Friday 8 January" */
  label: string
  times: string[]
}

const weekdayTimes = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00']
const weekendTimes = [...weekdayTimes, '20:30', '21:00']

const dayName = new Intl.DateTimeFormat('en-GB', { weekday: 'long' })
const dayAndMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
})

/** The next days the restaurant is open, starting tomorrow. */
export function openDays(today: Date, count: number): BookingDay[] {
  const days: BookingDay[] = []

  for (let ahead = 1; days.length < count; ahead++) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + ahead,
    )
    const weekday = date.getDay()
    const isClosed = weekday === 0 || weekday === 1
    if (isClosed) continue

    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    days.push({
      value: `${date.getFullYear()}-${month}-${day}`,
      label: `${dayName.format(date)} ${dayAndMonth.format(date)}`,
      times: weekday >= 5 ? weekendTimes : weekdayTimes,
    })
  }

  return days
}
