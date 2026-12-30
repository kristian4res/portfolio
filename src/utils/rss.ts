import type { FeaturedItem } from '../data/featured'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function buildRssFeed(items: FeaturedItem[], siteUrl: string): string {
  const normalizedSiteUrl = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`
  const feedUrl = `${normalizedSiteUrl}rss.xml`

  const itemsXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.content)}</description>
    </item>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kristian Torres — Software Engineer</title>
    <link>${escapeXml(normalizedSiteUrl)}</link>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>Software engineer. I build full-stack applications, work with cloud infrastructure, apply DevSecOps principles, and genuinely enjoy the process.</description>
    <language>en</language>
${itemsXml}
  </channel>
</rss>
`
}
