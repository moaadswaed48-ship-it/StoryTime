import { createHash } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { linkPackagesFor, packagesReachableFrom } from '../scripts/build-dir.ts'
import { contentPolicy, headersFile, inlineScripts, redirectsFile, withContentPolicy } from '../scripts/security.ts'

/** Launch check (12 Dec 2026): the build folder fix, the content policy and the Cloudflare host files. */
describe('a build folder outside the project (the pre-render step used to fail there with "Internal Server Error")', () => {
  it('links the project packages into it, once', () => {
    const dir = mkdtempSync(join(tmpdir(), 'storytime-builddir-'))
    try {
      const b = join(dir, 'build')
      expect(packagesReachableFrom(b)).toBe(false)
      expect(linkPackagesFor(b)).toBe('linked')
      expect(packagesReachableFrom(b)).toBe(true)
      expect(linkPackagesFor(b)).toBe('reachable')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
  it('leaves the usual build folder inside the project alone', () => {
    expect(linkPackagesFor('build')).toBe('reachable')
  })
})

const PAGE = '<!DOCTYPE html><html lang="en"><head><meta charSet="utf-8"/><title>x</title><script>window.a=1</script>' +
  '<script type="application/ld+json">{"@type":"WebSite"}</script><script type="module" src="/assets/x.js"></script>' +
  '<script type="module" async="">import("/assets/y.js")</script></head><body></body></html>'
const hash = (s: string) => createHash('sha256').update(s).digest('base64')

describe('content policy', () => {
  it('finds the inline scripts that run, not data blocks or src scripts', () => {
    expect(inlineScripts(PAGE)).toEqual(['window.a=1', 'import("/assets/y.js")'])
  })
  it('allows exactly those scripts by hash, never eval or inline script in general', () => {
    const p = contentPolicy(inlineScripts(PAGE))
    expect(p).toContain(`'sha256-${hash('window.a=1')}'`)
    expect(p).toContain(`'sha256-${hash('import("/assets/y.js")')}'`)
    expect(p).not.toMatch(/'unsafe-eval'|script-src[^;]*'unsafe-inline'/)
    expect(p).toContain("default-src 'self'")
    expect(p).toContain("object-src 'none'")
    expect(p).toContain("connect-src 'self' blob: data:;")
  })
  it('a launch build may also talk to its Supabase address (and its live updates), nothing else', () => {
    const p = contentPolicy([], 'https://abc.supabase.co/')
    expect(p).toContain("connect-src 'self' blob: data: https://abc.supabase.co wss://abc.supabase.co")
    expect(p).toContain("img-src 'self' data: blob: https://abc.supabase.co")
    expect(p).toContain("media-src 'self' blob: https://abc.supabase.co")
  })
  it('goes right after <meta charset>, before every script', () => {
    const out = withContentPolicy(PAGE)
    expect(out.indexOf('Content-Security-Policy')).toBeGreaterThan(out.indexOf('charSet'))
    expect(out.indexOf('Content-Security-Policy')).toBeLessThan(out.indexOf('<script'))
    expect(() => withContentPolicy(out)).toThrow(/already/)
  })
})

describe('Cloudflare host files', () => {
  it('_redirects sends the app and the email-link pages to the app start page with 200', () => {
    expect(redirectsFile('/')).toContain('/:lang/app/* /__spa-fallback 200')
    expect(redirectsFile('/')).toContain('/:lang/auth/* /__spa-fallback 200')
    expect(redirectsFile('/')).not.toMatch(/^\/\* /m) // no catch-all: unknown addresses must stay 404
  })
  it('_headers sets the security headers on everything and long caching on assets only', () => {
    const h = headersFile('/')
    expect(h).toMatch(/^\/\*\n {2}Content-Security-Policy: frame-ancestors 'none'/m)
    for (const k of ['X-Content-Type-Options: nosniff', 'Referrer-Policy:', 'Permissions-Policy:', 'Strict-Transport-Security: max-age=31536000', 'X-Frame-Options: DENY']) expect(h).toContain(k)
    expect(h).toContain('/assets/*\n  Cache-Control: public, max-age=31536000, immutable')
    // Each header line stays under Cloudflare's 2,000-character limit.
    for (const line of h.split('\n')) expect(line.length).toBeLessThan(2000)
  })
})
