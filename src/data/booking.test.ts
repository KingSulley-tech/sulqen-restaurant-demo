import { expect, it } from 'vitest'
import { openDays } from './booking.ts'

// Thursday 24 December 2026
const days = openDays(new Date(2026, 11, 24), 5)

it('starts tomorrow, skips Sunday and Monday, and crosses into a new year', () => {
  expect(days.map(({ value }) => value)).toEqual([
    '2026-12-25',
    '2026-12-26',
    '2026-12-29',
    '2026-12-30',
    '2026-12-31',
  ])
  expect(days[0]?.label).toBe('Friday 25 December')
})

it('offers later tables on Friday and Saturday only', () => {
  expect(days.map(({ times }) => times.at(-1))).toEqual([
    '21:00',
    '21:00',
    '20:00',
    '20:00',
    '20:00',
  ])
})
