import { describe, it, expect } from 'vitest'
import { buildRssFeed } from '../rss'
import { getSafeExternalUrl } from '../url'

describe('buildRssFeed', () => {
  it('generates valid RSS 2.0 XML with escaped special characters', () => {
    const xml = buildRssFeed(
      [
        {
          id: 1,
          title: 'A & B <Test>',
          content: 'Quoted "value" & \'single\'',
          link: 'https://example.com/item?a=1&b=2',
        },
      ],
      'https://kristian4res.github.io/portfolio',
    )

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(xml).toContain('<rss version="2.0"')
    expect(xml).toContain(
      '<atom:link href="https://kristian4res.github.io/portfolio/rss.xml" rel="self" type="application/rss+xml" />',
    )
    expect(xml).toContain('<title>A &amp; B &lt;Test&gt;</title>')
    expect(xml).toContain(
      '<description>Quoted &quot;value&quot; &amp; &apos;single&apos;</description>',
    )
    expect(xml).toContain('<link>https://example.com/item?a=1&amp;b=2</link>')
  })
})

describe('getSafeExternalUrl', () => {
  it('allows http and https URLs and neutralizes unsafe schemes', () => {
    expect(getSafeExternalUrl('https://example.com')).toBe('https://example.com/')
    expect(getSafeExternalUrl('http://example.com')).toBe('http://example.com/')
    expect(getSafeExternalUrl('javascript:alert(1)')).toBe('#')
    expect(getSafeExternalUrl('not-a-url')).toBe('#')
  })
})
