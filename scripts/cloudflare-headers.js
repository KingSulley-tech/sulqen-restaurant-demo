/**
 * Security and caching headers for Cloudflare Pages, which doesn't read
 * netlify.toml. Keep both the same: a test fails if they differ.
 */
export const cloudflareHeaders = {
  '/*': {
    'Content-Security-Policy':
      "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  },
  '/assets/*': {
    'Cache-Control': 'public, max-age=31536000, immutable',
  },
}

/**
 * The text of dist/_headers, or an empty string if no file is needed. Netlify
 * reads this file too, so the Cloudflare headers are only added when asked for.
 */
export function headersFile({ listedInSearch, onCloudflare }) {
  const rules = onCloudflare ? { ...cloudflareHeaders } : {}
  if (!listedInSearch) {
    // Covers photos as well as pages.
    rules['/*'] = { 'X-Robots-Tag': 'noindex', ...rules['/*'] }
  }
  return Object.entries(rules)
    .map(([path, headers]) => {
      const lines = Object.entries(headers).map(
        ([name, value]) => `  ${name}: ${value}\n`,
      )
      return `${path}\n${lines.join('')}`
    })
    .join('\n')
}
