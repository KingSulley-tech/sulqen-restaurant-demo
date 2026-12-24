import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '../routes.tsx'

beforeEach(async () => {
  render(<RouterProvider router={createMemoryRouter(routes)} />)
  await screen.findByRole('heading', { level: 1 })
})

describe('phone menu', () => {
  it('opens, then closes after choosing a page', async () => {
    const opener = screen.getByRole('button', { name: 'Open navigation' })
    fireEvent.click(opener)
    expect(opener.getAttribute('aria-expanded')).toBe('true')

    const menu = screen.getByRole('dialog', { name: 'Navigation' })
    fireEvent.click(within(menu).getByRole('link', { name: 'Our Story' }))
    await screen.findByRole('heading', { level: 1, name: 'Our Story' })
    expect(opener.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('reservation', () => {
  it('takes keyboard users to the form from any reserve link', async () => {
    const header = screen.getByRole('banner')
    fireEvent.click(within(header).getByRole('link', { name: /^Reserve/ }))
    const section = await screen.findByRole('region', {
      name: 'Sit close to the fire',
    })
    expect(document.activeElement).toBe(section)
  })

  it('confirms the choice, says it is a demonstration, and can be changed', () => {
    fireEvent.change(screen.getByLabelText('Guests'), {
      target: { value: '4 guests' },
    })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '18:30' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Reserve this table' }))

    const result = screen.getByRole('region', { name: 'Your table' })
    expect(result.textContent).toContain('18:30, 4 guests')
    expect(result.textContent).toContain('nothing has been booked')
    expect(document.activeElement).toBe(result)

    fireEvent.click(screen.getByRole('button', { name: 'Change the details' }))
    expect(screen.getByLabelText<HTMLSelectElement>('Guests').value).toBe(
      '4 guests',
    )
  })
})
