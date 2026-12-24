import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from './routes.tsx'

function openPage(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('page addresses', () => {
  it.each([
    ['/', 'Cooked over oak', 'Ashlar | Modern wood-fire restaurant in Accra'],
    ['/menu', 'Menu', 'Wood-fire menu | Ashlar, Accra'],
    [
      '/story',
      'Built around a fire',
      'Our story, built around a fire | Ashlar',
    ],
    ['/reservations', 'Reservations', 'Reservations demonstration | Ashlar'],
    ['/design-system', 'Ashlar', 'Design system | Ashlar'],
    ['/no-such-page', 'Page not found', 'Page not found | Ashlar'],
  ])('%s shows "%s"', async (path, heading, title) => {
    openPage(path)
    expect(
      await screen.findByRole('heading', { level: 1, name: heading }),
    ).toBeTruthy()
    await waitFor(() => expect(document.title).toBe(title))
  })

  it('moves focus to the new page after following a link', async () => {
    openPage('/')
    const nav = await screen.findByRole('navigation', { name: 'Main' })
    fireEvent.click(within(nav).getByRole('link', { name: 'Menu' }))
    await screen.findByRole('heading', { level: 1, name: 'Menu' })
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('main')),
    )
  })
})
