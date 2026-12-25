import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '../routes.tsx'

beforeEach(async () => {
  render(<RouterProvider router={createMemoryRouter(routes)} />)
  await screen.findByRole('heading', { level: 1 })
})

describe('opening screen', () => {
  // The test browser has no screen size, so this looks for hiding classes.
  it('shows the SULQEN line at every screen size', () => {
    const line = within(screen.getByRole('main')).getByText(
      'Restaurant website concept by SULQEN',
    )
    for (let part: Element | null = line; part; part = part.parentElement) {
      expect(part.className).not.toMatch(
        /(^|[\s:])(hidden|invisible|sr-only|opacity-0)(\s|$)/,
      )
    }
  })
})

describe('phone menu', () => {
  it('opens, then closes after choosing a page', async () => {
    const opener = screen.getByRole('button', { name: 'Open navigation' })
    fireEvent.click(opener)
    expect(opener.getAttribute('aria-expanded')).toBe('true')

    const menu = screen.getByRole('dialog', { name: 'Navigation' })
    fireEvent.click(within(menu).getByRole('link', { name: 'Our Story' }))
    await screen.findByRole('heading', {
      level: 1,
      name: 'Built around a fire',
    })
    expect(opener.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('booking section', () => {
  it('receives keyboard focus from the hero button', async () => {
    fireEvent.click(
      within(screen.getByRole('main')).getByRole('link', {
        name: 'Reserve a table',
      }),
    )
    const section = await screen.findByRole('region', {
      name: 'Sit close to the fire',
    })
    expect(document.activeElement).toBe(section)
  })

  it('carries the chosen evening to the Reservations page', async () => {
    const evening = screen.getByLabelText<HTMLSelectElement>('Evening')
    const chosen = evening.options[3]?.value
    fireEvent.change(evening, { target: { value: chosen } })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '18:30' },
    })
    fireEvent.change(screen.getByLabelText('Guests'), {
      target: { value: '4 guests' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))

    await screen.findByRole('heading', { level: 1, name: 'Reservations' })
    const value = (label: string) =>
      screen.getByLabelText<HTMLInputElement>(label).value
    expect([value('Date'), value('Time'), value('Guests')]).toEqual([
      chosen,
      '18:30',
      '4 guests',
    ])
  })
})
