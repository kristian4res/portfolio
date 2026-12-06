/**
 * Validates that an external link uses an HTTP(S) protocol,
 * preventing unsafe schemes such as javascript: or data:.
 */
export function getSafeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString()
    }
  } catch {
    return '#'
  }
  return '#'
}
