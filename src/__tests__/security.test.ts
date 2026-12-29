import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = process.cwd()

const APP_SOURCE_FILES = [
  'src/App.vue',
  'src/views/HomeView.vue',
  'src/components/ProfileNavHeader.vue',
  'src/components/ProfileCard.vue',
  'src/components/PageSection.vue',
  'src/components/ContentParagraph.vue',
  'src/utils/url.ts',
  'src/utils/rss.ts',
  'src/composables/useTheme.ts',
]

function readProjectFile(relativePath: string): string {
  return readFileSync(resolve(ROOT, relativePath), 'utf8')
}

function getCspHeaderFromHtml(html: string): string {
  const match = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/)
  return match ? match[1] : ''
}

describe('Security and metadata checks', () => {
  const indexHtml = readProjectFile('index.html')

  it('sets the page language to English', () => {
    expect(indexHtml).toContain('<html lang="en">')
  })

  it('sets a strict referrer policy', () => {
    expect(indexHtml).toContain(
      '<meta name="referrer" content="strict-origin-when-cross-origin" />',
    )
  })

  it('includes a strict Content Security Policy blocking untrusted scripts and embeds', () => {
    const csp = getCspHeaderFromHtml(indexHtml)

    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("script-src 'self'")
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/)
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-eval'/)
    expect(csp).toContain("img-src 'self' data:")
    expect(csp).toContain("font-src 'self'")
    expect(csp).toContain("connect-src 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("base-uri 'self'")
    expect(csp).toContain("form-action 'none'")
  })

  it('loads only the app module script with no inline scripts', () => {
    const scriptTags = indexHtml.match(/<script\b[^>]*>/g) ?? []

    expect(scriptTags).toHaveLength(1)
    expect(scriptTags[0]).toContain('type="module"')
    expect(scriptTags[0]).toContain('src="/src/main.ts"')
  })

  it('includes a descriptive title, meta description, and RSS feed link', () => {
    expect(indexHtml).toContain('<title>Kristian Torres — Software Engineer</title>')
    expect(indexHtml).toMatch(/<meta\s+name="description"\s+content="[^"]+"/)
    expect(indexHtml).toContain('type="application/rss+xml"')
    expect(indexHtml).toContain('href="/portfolio/rss.xml"')
  })

  it('does not use unsafe HTML or code-execution patterns in source files', () => {
    const unsafePatterns = [
      { label: 'v-html', pattern: /\bv-html\b/ },
      { label: 'innerHTML', pattern: /\binnerHTML\b/ },
      { label: 'eval()', pattern: /\beval\s*\(/ },
      { label: 'new Function()', pattern: /\bnew Function\b/ },
    ]

    for (const file of APP_SOURCE_FILES) {
      const source = readProjectFile(file)
      for (const { pattern } of unsafePatterns) {
        expect(source).not.toMatch(pattern)
      }
    }
  })

  it('protects every target="_blank" link with rel="noopener noreferrer"', () => {
    for (const file of APP_SOURCE_FILES) {
      const source = readProjectFile(file)
      const newTabLinks = source.match(/target="_blank"[^>]*>/g) ?? []

      for (const linkTag of newTabLinks) {
        expect(linkTag).toContain('rel="noopener noreferrer"')
      }
    }
  })
})
