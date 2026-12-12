// Security headers and host rules for the launch host (Cloudflare Pages, or Workers static assets: both read the same
// _headers and _redirects files). Written into the built site by scripts/postbuild.mjs; checked by
// e2e/launch-build.spec.ts against scripts/qa/serve-cloudflare.mjs, which serves a build the way Cloudflare does.
//
// The content policy (which scripts, pictures, fonts and connections a page may use) is a <meta> tag in each page,
// because each pre-rendered page carries its own small inline start-up scripts (React Router's hydration data), and
// a hash of each one is the only safe way to allow them; one shared header would need every page's hashes and is
// over the host's 2,000-character header limit. The parts a <meta> tag cannot carry (who may frame the site) are in
// _headers. Both policies apply together; each only narrows what the other allows.
import { createHash } from 'node:crypto'

/** Every executable inline <script> body in an HTML page (not src= scripts, not JSON-LD or other data blocks). */
export function inlineScripts(html: string): string[] {
  const out: string[] = []
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1] ?? ''
    if (/\ssrc=/i.test(attrs)) continue
    const type = attrs.match(/\stype="([^"]*)"/i)?.[1]?.toLowerCase()
    if (type && type !== 'module' && type !== 'text/javascript' && type !== 'application/javascript') continue
    out.push(m[2]!)
  }
  return out
}

const sha256 = (s: string) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`

/**
 * The page's content policy. `backend` is the Supabase address of a launch build (its API, sign-in, story files and
 * signed links to pictures, recordings and films); a test-mode build talks to nothing outside the site.
 *   script-src: the site's own files, this page's inline start-up scripts by hash, and WebAssembly (the 3D models'
 *               mesh decoder is a small built-in WebAssembly program; 'wasm-unsafe-eval' allows only that, not eval).
 *   style-src:  'unsafe-inline' because React writes style="" attributes into pre-rendered pages (positions, colours).
 *   img/media:  blob: for pictures and recordings held in the browser (the 3D models' textures, the test backend).
 */
export function contentPolicy(scripts: string[], backend?: string): string {
  const api = backend ? new URL(backend).origin : ''
  const ws = api ? api.replace(/^http/, 'ws') : ''
  const hashes = [...new Set(scripts.map(sha256))]
  return [
    `default-src 'self'`,
    `script-src 'self' 'wasm-unsafe-eval' ${hashes.join(' ')}`.trim(),
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: ${api}`.trim(),
    `media-src 'self' blob: ${api}`.trim(),
    `font-src 'self'`,
    `connect-src 'self' blob: data: ${api} ${ws}`.replace(/\s+/g, ' ').trim(),
    `worker-src 'self' blob:`,
    `manifest-src 'self'`,
    `frame-src 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `upgrade-insecure-requests`,
  ].join('; ')
}

/** The page with its content policy as the first thing after <meta charset>, before any script. */
export function withContentPolicy(html: string, backend?: string): string {
  if (html.includes('http-equiv="Content-Security-Policy"')) throw new Error('page already has a content policy')
  const tag = `<meta http-equiv="Content-Security-Policy" content="${contentPolicy(inlineScripts(html), backend)}"/>`
  const at = html.search(/<meta charset[^>]*>/i)
  if (at < 0) throw new Error('page has no <meta charset>')
  const end = html.indexOf('>', at) + 1
  return html.slice(0, end) + tag + html.slice(end)
}

/**
 * _headers: security headers on every response, and long caching for the fingerprinted files in assets/.
 * HSTS without includeSubDomains or preload: the owner's other subdomains are not ours to decide.
 */
export function headersFile(basePath: string): string {
  return [
    '# Cloudflare: headers for every response. Written by scripts/postbuild.mjs (scripts/security.ts); do not edit here.',
    `${basePath}*`,
    `  Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'`,
    '  X-Frame-Options: DENY',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
    '  Cross-Origin-Opener-Policy: same-origin',
    '  Strict-Transport-Security: max-age=31536000',
    `${basePath}assets/*`,
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n')
}

/**
 * _redirects: the signed-in app and the email-link pages are drawn in the browser, so every address under them gets
 * the app's start page with status 200. Any other unknown address gets 404.html with status 404 (the host's own
 * rule), which shows the not-found page in the visitor's language.
 */
export function redirectsFile(basePath: string): string {
  const spa = `${basePath}__spa-fallback`
  return [
    '# Cloudflare: written by scripts/postbuild.mjs (scripts/security.ts); do not edit here.',
    ...['app', 'auth'].flatMap((part) => [`${basePath}:lang/${part} ${spa} 200`, `${basePath}:lang/${part}/* ${spa} 200`]),
    '',
  ].join('\n')
}
