import { describe, it, expect } from 'vitest'
import { filterByAllTags } from '../features.js'

const menu = [
  { id: 'a', name: 'Nasi Lemak Ayam', tags: ['Halal', 'Spicy', 'Contains nuts'] },
  { id: 'b', name: 'Mac and Cheese', tags: ['Halal', 'Vegetarian', 'Dairy'] },
  { id: 'c', name: 'Iced Lemon Tea', tags: ['Halal'] },
]

describe('filterByAllTags', () => {
  it('returns every item when no tags are ticked', () => {
    expect(filterByAllTags(menu, [])).toEqual(menu)
  })

  it('keeps items that have one ticked tag', () => {
    const names = filterByAllTags(menu, ['Spicy']).map((i) => i.name)
    expect(names).toEqual(['Nasi Lemak Ayam'])
  })

  it('keeps only items that have BOTH of two ticked tags', () => {
    const names = filterByAllTags(menu, ['Halal', 'Vegetarian']).map((i) => i.name)
    expect(names).toEqual(['Mac and Cheese'])
  })
})