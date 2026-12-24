export const site = {
  name: 'Ashlar',
  tagline: 'Modern wood-fire restaurant',
}

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Story', path: '/story' },
  { label: 'Reservations', path: '/reservations' },
]

/** Spread onto a link to glide to the booking form on the homepage. */
export const reserveLink = { to: '/#reserve', preventScrollReset: true }

export const hours = [
  { term: 'Tuesday to Thursday', detail: '17:30 – 22:00' },
  { term: 'Friday and Saturday', detail: '17:30 – 23:00' },
  { term: 'Sunday and Monday', detail: 'Closed' },
]

/**
 * Invented details that cannot reach a real person: the phone number is from
 * the range Ofcom reserves for fiction, and ".example" is never a real domain.
 */
export const contact = {
  address: ['14 Quarry Lane', 'London'],
  phone: { label: '020 7946 0142', href: 'tel:+442079460142' },
  email: { label: 'hello@ashlar.example', href: 'mailto:hello@ashlar.example' },
}

/** Ashlar has no real accounts, so these open each network's front page. */
export const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/' },
]
