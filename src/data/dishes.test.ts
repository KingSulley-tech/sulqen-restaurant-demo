import { describe, expect, it } from 'vitest'
import { courses, diets, filterMenu, signatureDishes } from './dishes.ts'

const names = (course: string, diet: string) =>
  filterMenu(course, diet).flatMap(({ dishes }) =>
    dishes.map(({ name }) => name),
  )

describe('menu', () => {
  it('names every dish once and gives it a description and a price', () => {
    const all = courses.flatMap(({ dishes }) => dishes)
    expect(new Set(all.map(({ name }) => name)).size).toBe(all.length)
    expect(all.every((dish) => dish.description && dish.price > 0)).toBe(true)
  })

  it('includes every dish shown on the homepage', () => {
    expect(names('All', 'Any')).toEqual(
      expect.arrayContaining(signatureDishes.map(({ name }) => name)),
    )
  })

  it('uses only dietary labels that the filter offers', () => {
    const labels = courses.flatMap(({ dishes }) =>
      dishes.flatMap(({ dietary = [] }) => dietary),
    )
    expect(diets).toEqual(expect.arrayContaining(labels))
  })

  it('combines course and diet, counting vegan dishes as vegetarian', () => {
    expect(names('From the fire', 'Vegetarian')).toEqual([
      'Fire-roasted mushrooms',
      'Coal-roasted cabbage',
    ])
    expect(names('From the fire', 'Vegan')).toEqual(['Coal-roasted cabbage'])
  })
})
