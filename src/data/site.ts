export const site = {
  name: 'Ashlar',
  tagline: 'Modern wood-fire restaurant',
  location: 'Accra, Ghana',
}

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Story', path: '/story' },
  { label: 'Reservations', path: '/reservations' },
]

/** Spread onto a homepage link to glide to its booking section. */
export const reserveLink = { to: '/#reserve', preventScrollReset: true }

export const hours = [
  { term: 'Tuesday to Thursday', detail: '17:30 – 22:00' },
  { term: 'Friday and Saturday', detail: '17:30 – 23:00' },
  { term: 'Sunday and Monday', detail: 'Closed' },
]

/**
 * Placeholders. Shown as plain text, not links, so nobody calls or writes to
 * a stranger. Replace them, and the note in the footer, with real details.
 */
export const contact = {
  address: 'Accra, Ghana (fictional location)',
  phone: '+233 00 000 0000',
  email: 'hello@ashlar.example',
}

/**
 * Placeholders. Shown as plain words until the accounts exist; then give each
 * one its address and turn it into a link in SiteFooter.
 */
export const social = ['Instagram', 'Facebook', 'TikTok']
