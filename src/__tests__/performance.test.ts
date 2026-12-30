import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = process.cwd()

describe('Performance and lightweight baseline', () => {
  it('keeps the profile image small and avoids external font or image CDNs', () => {
    const profilePicSize = statSync(resolve(ROOT, 'src/assets/profile-pic.jpg')).size
    expect(profilePicSize).toBeLessThanOrEqual(150 * 1024)

    const checkedFiles = [
      'index.html',
      'src/App.vue',
      'src/views/HomeView.vue',
      'src/components/ProfileNavHeader.vue',
      'src/assets/base.css',
      'src/assets/main.css',
      'src/data/featured.ts',
    ]

    const blockedExternalHosts = [
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'images.unsplash.com',
      'plus.unsplash.com',
    ]

    for (const file of checkedFiles) {
      const content = readFileSync(resolve(ROOT, file), 'utf8')
      for (const host of blockedExternalHosts) {
        expect(content).not.toContain(host)
      }
    }
  })

  it('keeps the built RSS feed and JS/CSS bundles within size budgets', () => {
    const distDir = resolve(ROOT, 'dist')
    if (!existsSync(distDir)) {
      return
    }

    const rssPath = resolve(distDir, 'rss.xml')
    expect(existsSync(rssPath)).toBe(true)
    const rss = readFileSync(rssPath, 'utf8')
    expect(rss).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(rss).toContain('<rss version="2.0"')
    expect(statSync(rssPath).size).toBeLessThanOrEqual(32 * 1024)

    const assetsDir = resolve(distDir, 'assets')
    if (!existsSync(assetsDir)) {
      return
    }

    const assets = readdirSync(assetsDir)
    const totalSizeFor = (extension: string) =>
      assets
        .filter((file) => file.endsWith(extension))
        .reduce((sum, file) => sum + statSync(resolve(assetsDir, file)).size, 0)

    expect(totalSizeFor('.js')).toBeLessThanOrEqual(160 * 1024)
    expect(totalSizeFor('.css')).toBeLessThanOrEqual(30 * 1024)
  })
})
