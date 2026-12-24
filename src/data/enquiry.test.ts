import { describe, expect, it } from 'vitest'
import { checkEnquiry, emptyEnquiry, type Enquiry } from './enquiry.ts'

const today = new Date(2026, 11, 24)
const good: Enquiry = {
  ...emptyEnquiry,
  date: '2026-12-29',
  time: '19:00',
  name: 'Ama Owusu',
  email: 'ama@example.com',
  phone: '+233 24 000 0000',
}

describe('checkEnquiry', () => {
  it('accepts a complete enquiry', () => {
    expect(checkEnquiry(good, today)).toEqual({})
  })

  it('asks for every required detail', () => {
    expect(Object.keys(checkEnquiry(emptyEnquiry, today))).toEqual([
      'date',
      'time',
      'name',
      'email',
      'phone',
    ])
  })

  it.each<[keyof Enquiry, string, string]>([
    ['date', '2026-12-24', 'from tomorrow'],
    ['date', '2027-06-01', 'up to Wednesday 24 March'],
    ['date', '2026-12-28', 'closed on Sundays and Mondays'],
    ['time', '21:00', 'Choose a time'],
    ['guests', '40 guests', 'how many guests'],
    ['name', ' A ', 'full name'],
    ['email', 'ama@example', 'full email'],
    ['email', 'ama example.com', 'full email'],
    ['phone', '12345', 'full phone'],
    ['phone', 'call me 0240000000', 'full phone'],
    ['notes', 'x'.repeat(301), '300 characters'],
  ])('explains a problem with %s: %s', (field, value, message) => {
    expect(checkEnquiry({ ...good, [field]: value }, today)[field]).toContain(
      message,
    )
  })
})
