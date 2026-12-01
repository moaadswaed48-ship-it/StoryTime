import * as chromeLauncher from 'chrome-launcher'
import lighthouse from 'lighthouse'
const chrome = await chromeLauncher.launch({ chromePath: '/opt/pw-browsers/chromium', chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] })
const r = await lighthouse('http://localhost:4873/en/', { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance'], enableErrorReporting: false })
const a = r.lhr.audits
for (const k of ['largest-contentful-paint-element', 'lcp-breakdown-insight', 'lcp-discovery-insight', 'render-blocking-insight']) console.log(k, JSON.stringify(a[k]?.details ?? a[k]?.displayValue ?? null).slice(0, 1500))
await chrome.kill()
