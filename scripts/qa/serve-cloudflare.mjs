// Serves a launch build (BASE_PATH=/) the way Cloudflare Pages serves it, for the launch checks (12 Dec 2026):
//   BUILD_DIR=/some/dir node scripts/qa/serve-cloudflare.mjs [--port=4391]
// What it copies from the host: the headers in _headers (rules matched by path, `*` and `:name` placeholders,
// `! Name` removes one), the 200 rewrites in _redirects, a folder address without its slash sent to it (308),
// `x.html` served at `x`, any other unknown address answered with 404.html and status 404, and text files compressed
// (brotli or gzip, as the browser asks), as a real host would. Nothing here is used in production.
import { brotliCompressSync, constants, gzipSync } from 'node:zlib'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'

const root = resolve(import.meta.dirname, '..', '..', process.env.BUILD_DIR || 'build', 'client')
const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? process.env.PORT ?? 4391)
if (!existsSync(resolve(root, '_headers'))) throw new Error(`${root} has no _headers: build with BASE_PATH=/ first`)

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt',
}
const COMPRESS = /^(text\/|application\/(javascript|json|xml|octet-stream)|image\/svg)/

/** A Cloudflare path pattern as a regular expression: `*` matches anything (splat), `:name` one path segment. */
const pattern = (p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/:[A-Za-z]\w*/g, '[^/]+') + '$')

const headerRules = []
for (const line of readFileSync(resolve(root, '_headers'), 'utf8').split('\n')) {
  if (!line.trim() || line.trim().startsWith('#')) continue
  if (!/^\s/.test(line)) headerRules.push({ re: pattern(line.trim()), set: [], unset: [] })
  else if (line.trim().startsWith('!')) headerRules.at(-1).unset.push(line.trim().slice(1).trim().toLowerCase())
  else { const i = line.indexOf(':'); headerRules.at(-1).set.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]) }
}
const rewrites = []
if (existsSync(resolve(root, '_redirects'))) {
  for (const line of readFileSync(resolve(root, '_redirects'), 'utf8').split('\n')) {
    const [from, to, status = '302'] = line.trim().split(/\s+/)
    if (!from || from.startsWith('#')) continue
    rewrites.push({ re: pattern(from), to, status: Number(status) })
  }
}

function headersFor(path) {
  const out = new Map()
  for (const r of headerRules) {
    if (!r.re.test(path)) continue
    for (const [k, v] of r.set) out.set(k.toLowerCase(), out.has(k.toLowerCase()) ? `${out.get(k.toLowerCase())}, ${v}` : v)
    for (const k of r.unset) out.delete(k)
  }
  return Object.fromEntries(out)
}

/** The file for a URL path, or null. Folders are handled by the caller. */
function fileFor(path) {
  const f = resolve(root, '.' + path)
  if (!f.startsWith(root + sep)) return null
  if (existsSync(f) && statSync(f).isFile()) return f
  if (!extname(path) && existsSync(f + '.html')) return f + '.html'
  return null
}

const cache = new Map()
function send(req, res, status, file, path) {
  const type = TYPES[extname(file)] ?? 'application/octet-stream'
  const headers = { ...headersFor(path), 'content-type': type }
  let body = readFileSync(file)
  const accept = String(req.headers['accept-encoding'] ?? '')
  if (COMPRESS.test(type) && body.length > 1024) {
    const enc = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null
    if (enc) {
      const key = `${enc}:${file}`
      if (!cache.has(key)) cache.set(key, enc === 'br' ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }) : gzipSync(body, { level: 9 }))
      body = cache.get(key)
      headers['content-encoding'] = enc
      headers.vary = 'Accept-Encoding'
    }
  }
  headers['content-length'] = body.length
  res.writeHead(status, headers)
  res.end(req.method === 'HEAD' ? undefined : body)
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://x')
  const path = decodeURIComponent(url.pathname)
  for (const r of rewrites) {
    if (!r.re.test(path)) continue
    if (r.status === 200) { const f = fileFor(r.to); if (f) return send(req, res, 200, f, path) }
    else return void res.writeHead(r.status, { location: r.to }).end()
  }
  const f = resolve(root, '.' + path)
  if (f.startsWith(root) && existsSync(f) && statSync(f).isDirectory()) {
    if (!path.endsWith('/')) return void res.writeHead(308, { location: path + '/' + url.search, ...headersFor(path) }).end()
    if (existsSync(resolve(f, 'index.html'))) return send(req, res, 200, resolve(f, 'index.html'), path)
  }
  if (path.endsWith('.html') && !path.endsWith('/index.html') && fileFor(path)) return void res.writeHead(308, { location: path.slice(0, -5) }).end()
  const file = fileFor(path)
  if (file && !/[\\/]_(headers|redirects)$/.test(file)) return send(req, res, 200, file, path)
  send(req, res, 404, resolve(root, '404.html'), path)
}).listen(port, () => console.log(`serving ${root} like Cloudflare at http://localhost:${port}/`))
