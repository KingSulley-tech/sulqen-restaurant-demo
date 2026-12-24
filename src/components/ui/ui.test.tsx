import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { photos } from '../../data/photos.ts'
import { TextField } from './Field.tsx'
import { FilterGroup } from './FilterGroup.tsx'
import { NavItem } from './NavItem.tsx'
import { Photo } from './Photo.tsx'

describe('TextField', () => {
  it('connects its label, hint and error to the input', () => {
    render(<TextField label="Email" hint="For updates" error="Add an email" />)
    const input = screen.getByLabelText('Email')
    const describedBy = input.getAttribute('aria-describedby')?.split(' ') ?? []
    expect(
      describedBy.map((id) => document.getElementById(id)?.textContent),
    ).toEqual(['For updates', 'Add an email'])
    expect(input.getAttribute('aria-invalid')).toBe('true')
  })

  it('is not marked invalid without an error', () => {
    render(<TextField label="Email" />)
    const input = screen.getByLabelText('Email')
    expect(input.hasAttribute('aria-invalid')).toBe(false)
    expect(input.hasAttribute('aria-describedby')).toBe(false)
  })
})

describe('FilterGroup', () => {
  it('marks the active choice and reports a new one', () => {
    const onSelect = vi.fn()
    render(
      <FilterGroup
        label="Course"
        options={['All', 'Mains']}
        selected="All"
        onSelect={onSelect}
      />,
    )
    const all = screen.getByRole('button', { name: 'All' })
    expect(all.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'Mains' }))
    expect(onSelect).toHaveBeenCalledWith('Mains')
  })
})

describe('NavItem', () => {
  it('marks only the current page', () => {
    render(
      <MemoryRouter initialEntries={['/menu']}>
        <NavItem to="/">Home</NavItem>
        <NavItem to="/menu">Menu</NavItem>
      </MemoryRouter>,
    )
    expect(screen.getByText('Menu').getAttribute('aria-current')).toBe('page')
    expect(screen.getByText('Home').hasAttribute('aria-current')).toBe(false)
  })
})

describe('Photo', () => {
  it('offers every file size and a description', () => {
    render(<Photo photo={photos.hearth} sizes="100vw" />)
    const image = screen.getByAltText(photos.hearth.alt)
    expect(image.getAttribute('srcset')?.split(', ')).toHaveLength(3)
  })
})
