import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { openDays } from '../data/booking.ts'
import { routes } from '../routes.tsx'

async function openPage(path: string, heading: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { level: 1, name: heading })
}

function fill(label: string | RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

describe('menu page', () => {
  const press = (name: string) =>
    fireEvent.click(screen.getByRole('button', { name }))

  it('filters by course and diet together, and resets', async () => {
    await openPage('/menu', 'Menu')
    expect(screen.getByText(/^27 dishes/)).toBeTruthy()

    press('Sides')
    expect(screen.getByRole('heading', { name: 'Ash-baked yam' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Hearth bread' })).toBeNull()

    press('Vegan')
    expect(screen.getByText(/^3 dishes/)).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Ash-baked yam' })).toBeNull()

    press('All')
    press('Any')
    expect(screen.getByText(/^27 dishes/)).toBeTruthy()
  })
})

describe('reservations page', () => {
  it('explains what is missing and goes to the first problem', async () => {
    await openPage('/reservations', 'Reservations')
    fireEvent.click(screen.getByRole('button', { name: 'Send demo enquiry' }))

    expect(screen.getByRole('alert').textContent).toContain('5 details need')
    const date = screen.getByLabelText('Date')
    expect(document.activeElement).toBe(date)
    expect(date.getAttribute('aria-invalid')).toBe('true')
    expect(screen.queryByText('Your demo enquiry is complete')).toBeNull()
  })

  it('checks an answer when leaving it, and clears once fixed', async () => {
    await openPage('/reservations', 'Reservations')
    fill('Email', 'ama@example')
    expect(screen.queryByText(/full email address/)).toBeNull()
    fireEvent.blur(screen.getByLabelText('Email'))
    expect(screen.getByText(/full email address/)).toBeTruthy()
    fill('Email', 'ama@example.com')
    expect(screen.queryByText(/full email address/)).toBeNull()
  })

  it('confirms the details, says nothing is booked, and keeps answers', async () => {
    await openPage('/reservations', 'Reservations')
    const day = openDays(new Date(), 1)[0]
    fill('Date', day?.value ?? '')
    fill('Time', '19:00')
    fill('Full name', 'Ama Owusu')
    fill('Email', 'ama@example.com')
    fill('Phone', '024 000 0000')
    fill(/^Allergies/, 'No peanuts, please')
    fireEvent.click(screen.getByRole('button', { name: 'Send demo enquiry' }))

    const result = screen.getByRole('region', {
      name: 'Your demo enquiry is complete',
    })
    expect(document.activeElement).toBe(result)
    for (const text of [
      day?.label,
      '19:00',
      '2 guests',
      'Ama Owusu',
      'No peanuts, please',
    ]) {
      expect(within(result).getByText(text ?? '')).toBeTruthy()
    }
    expect(result.textContent).toContain('no table has been booked')

    fireEvent.click(screen.getByRole('button', { name: 'Change the details' }))
    expect(screen.getByLabelText<HTMLInputElement>('Full name').value).toBe(
      'Ama Owusu',
    )
  })
})
