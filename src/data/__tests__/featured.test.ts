import { describe, it, expect } from 'vitest'
import { featuredItems } from '../featured'

describe('featuredItems', () => {
  it('contains valid, uniquely keyed items with HTTPS links', () => {
    expect(featuredItems.length).toBeGreaterThan(0)

    const ids = new Set<number>()
    const links = new Set<string>()

    for (const item of featuredItems) {
      expect(item.id).toBeTypeOf('number')
      expect(ids.has(item.id)).toBe(false)
      ids.add(item.id)

      expect(item.title.trim().length).toBeGreaterThan(0)
      expect(item.content.trim().length).toBeGreaterThan(0)

      const parsed = new URL(item.link)
      expect(parsed.protocol).toBe('https:')
      expect(links.has(item.link)).toBe(false)
      links.add(item.link)
    }
  })
})
