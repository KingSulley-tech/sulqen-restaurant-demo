import { expect, it } from 'vitest'
import { bookingRange, openDays, timesOn } from './booking.ts'

// Thursday 24 December 2026
const today = new Date(2026, 11, 24)

it('starts tomorrow, skips Sunday and Monday, and crosses into a new year', () => {
  const days = openDays(today, 6)
  expect(days.map(({ value }) => value)).toEqual([
    '2026-12-25',
    '2026-12-26',
    '2026-12-29',
    '2026-12-30',
    '2026-12-31',
    '2027-01-01',
  ])
  expect(days[0]?.label).toBe('Friday 25 December')
})

it('offers later tables on Friday and Saturday, and none when closed', () => {
  expect(timesOn('2026-12-29').at(-1)).toBe('20:00')
  expect(timesOn('2026-12-26').at(-1)).toBe('21:00')
  expect(timesOn('2026-12-27')).toEqual([])
  expect(timesOn('2026-12-28')).toEqual([])
})

it('opens bookings from tomorrow for 90 days', () => {
  expect(bookingRange(today)).toEqual({
    first: '2026-12-25',
    last: '2027-03-24',
  })
})
