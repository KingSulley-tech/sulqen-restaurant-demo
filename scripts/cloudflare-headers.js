/**
 * Security and caching headers for Cloudflare, which doesn't read netlify.toml.
 * Keep both the same: a test fails if they differ.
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
 * Cloudflare sets WORKERS_CI while it builds a Worker, and CF_PAGES while it
 * builds a Pages project. Netlify sets neither.
 */
export function isCloudflareBuild(env) {
  return env.WORKERS_CI === '1' || env.CF_PAGES === '1'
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
