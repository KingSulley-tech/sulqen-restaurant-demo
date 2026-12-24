import { bookingRange, describeDay, guestOptions, timesOn } from './booking.ts'

export type Enquiry = {
  date: string
  time: string
  guests: string
  name: string
  email: string
  phone: string
  occasion: string
  notes: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const notesLimit = 300

export const emptyEnquiry: Enquiry = {
  date: '',
  time: '',
  guests: '2 guests',
  name: '',
  email: '',
  phone: '',
  occasion: 'None',
  notes: '',
}

function checkDate(date: string, today: Date) {
  const { first, last } = bookingRange(today)
  if (!date) return 'Choose a date'
  if (date < first) return 'Choose a date from tomorrow onwards'
  if (date > last) return `Choose a date up to ${describeDay(last)}`
  if (timesOn(date).length === 0) {
    return 'We’re closed on Sundays and Mondays. Choose Tuesday to Saturday'
  }
}

function checkEmail(email: string) {
  if (!email.trim()) return 'Enter your email address'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email.trim())) {
    return 'Enter a full email address, such as ama@example.com'
  }
}

function checkPhone(phone: string) {
  const digits = phone.replace(/\D/g, '').length
  if (!phone.trim()) return 'Enter your phone number'
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits < 9 || digits > 15) {
    return 'Enter a full phone number, using only digits, such as 024 000 0000'
  }
}

/** Lists what still needs fixing. An empty result means all is well. */
export function checkEnquiry(enquiry: Enquiry, today: Date): EnquiryErrors {
  const problems: EnquiryErrors = {
    date: checkDate(enquiry.date, today),
    time: timesOn(enquiry.date).includes(enquiry.time)
      ? undefined
      : 'Choose a time',
    guests: guestOptions.includes(enquiry.guests)
      ? undefined
      : 'Choose how many guests',
    name: enquiry.name.trim().length < 2 ? 'Enter your full name' : undefined,
    email: checkEmail(enquiry.email),
    phone: checkPhone(enquiry.phone),
    notes:
      enquiry.notes.length > notesLimit
        ? `Shorten this to ${notesLimit} characters`
        : undefined,
  }
  return Object.fromEntries(
    Object.entries(problems).filter(([, message]) => message),
  )
}
