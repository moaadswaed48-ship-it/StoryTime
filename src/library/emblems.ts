/**
 * The stamped emblems of the series covers, drawn on a 64 × 64 grid.
 * `fg` is the foil, `ko` the knock-out (the cloth showing through) — the same drawing is used as
 * a mask for an element painted in foil (spine, cover, detail view) and as a tiled pattern stamped
 * all over a cover board.
 * The old maple-leaf emblem was removed: it belonged to the autumn look (project rule 2).
 */
import type { Emblem } from './types'

interface Paint {
  fg: string
  ko: string
}

const spin = (n: number, step: number, inner: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * step} 32 32)">${inner(i)}</g>`).join('')

const DRAW: Record<Emblem, (p: Paint) => string> = {
  snow: ({ fg, ko }) =>
    `<g fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${spin(3, 60, () => `<path d="M32 5V59M32 13.5l-6-5.5M32 13.5l6-5.5M32 50.5l-6 5.5M32 50.5l6 5.5M32 22l-4.6-4M32 22l4.6-4M32 42l-4.6 4M32 42l4.6 4"/>`)}</g>` +
    `<circle cx="32" cy="32" r="3" fill="${ko}"/>`,
  drop: ({ fg, ko }) =>
    `<path d="M32 4.5C32 4.5 12.5 27 12.5 40.5a19.5 19.5 0 0 0 39 0C51.5 27 32 4.5 32 4.5Z" fill="${fg}"/>` +
    `<path d="M21.5 40.5a10.5 10.5 0 0 0 7.6 10" fill="none" stroke="${ko}" stroke-width="2.6" stroke-linecap="round"/>`,
  flower: ({ fg, ko }) =>
    spin(6, 60, () => `<ellipse cx="32" cy="15" rx="7.8" ry="11.6" fill="${fg}"/>`) +
    `<circle cx="32" cy="32" r="7.6" fill="${ko}"/><circle cx="32" cy="32" r="3.8" fill="${fg}"/>`,
  seed: ({ fg, ko }) =>
    `<path d="M32 58V30" fill="none" stroke="${fg}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M31.4 37C19.5 37.4 10.6 29.6 9.6 16.6 22.4 16 31.4 24.4 31.4 37Z" fill="${fg}"/>` +
    `<path d="M32.6 30.4C32.6 18.6 40.8 9.4 54.4 8.8 55 21 46.4 30.4 32.6 30.4Z" fill="${fg}"/>` +
    `<path d="M15.5 22.5 27.5 33.5M49.5 14 37 26.5" fill="none" stroke="${ko}" stroke-width="1.5" stroke-linecap="round"/>` +
    `<path d="M16 58.4h32" fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round"/>`,
  rainbow: ({ fg }) =>
    `<g fill="none" stroke="${fg}" stroke-linecap="round"><path d="M8 46a24 24 0 0 1 48 0" stroke-width="4.6"/><path d="M16.2 46a15.8 15.8 0 0 1 31.6 0" stroke-width="4.2"/><path d="M24.2 46a7.8 7.8 0 0 1 15.6 0" stroke-width="3.8"/></g>` +
    `<g fill="${fg}"><circle cx="6.5" cy="50" r="4.6"/><circle cx="12.5" cy="48" r="5.4"/><circle cx="18.6" cy="50.6" r="4"/><rect x="4" y="50" width="17" height="5" rx="2.5"/><circle cx="45.4" cy="50.6" r="4"/><circle cx="51.5" cy="48" r="5.4"/><circle cx="57.5" cy="50" r="4.6"/><rect x="43" y="50" width="17" height="5" rx="2.5"/></g>`,
  sun: ({ fg }) =>
    `<circle cx="32" cy="32" r="11.5" fill="${fg}"/>` +
    `<g fill="none" stroke="${fg}" stroke-width="3.4" stroke-linecap="round">${spin(12, 30, (i) => (i % 2 ? `<path d="M32 10.5v3.6"/>` : `<path d="M32 5.5v8.6"/>`))}</g>`,
  shade: ({ fg, ko }) =>
    `<path d="M32 5.5a13.5 13.5 0 0 1 12.9 9.6A11.6 11.6 0 0 1 47 38H17a11.6 11.6 0 0 1 2.1-22.9A13.5 13.5 0 0 1 32 5.5Z" fill="${fg}"/>` +
    `<path d="M29.3 37h5.4l1.9 16.5h-9.2Z" fill="${fg}"/>` +
    `<path d="M32 37V24.5M32 31.5l5.6-5.2M32 34l-5.2-4.6" fill="none" stroke="${ko}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<ellipse cx="38" cy="57.2" rx="17" ry="3" fill="${fg}" opacity=".6"/>`,
  starfish: ({ fg, ko }) =>
    `<path d="M32 7 38.6 24.2 56.7 25.4 42.8 37 47.3 54.6 32 45 16.7 54.6 21.2 37 7.3 25.4 25.4 24.2Z" fill="${fg}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>` +
    `<g fill="${ko}"><circle cx="32" cy="33.4" r="1.9"/><circle cx="32" cy="24" r="1.5"/><circle cx="32" cy="16" r="1.3"/><circle cx="40.6" cy="30.6" r="1.5"/><circle cx="48" cy="28.4" r="1.3"/><circle cx="37.4" cy="40.6" r="1.5"/><circle cx="41.8" cy="47" r="1.3"/><circle cx="26.6" cy="40.6" r="1.5"/><circle cx="22.2" cy="47" r="1.3"/><circle cx="23.4" cy="30.6" r="1.5"/><circle cx="16" cy="28.4" r="1.3"/></g>`,
  olive: ({ fg }) =>
    `<path d="M11 55Q30 41 51 12" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<g fill="${fg}">${[
      [18.8, 38.3, 17.5, -105],
      [28.8, 29.3, 17.5, -105],
      [39, 18.4, 16, -105],
      [34.6, 40.8, 17.5, -8],
      [45.4, 29.8, 16.5, -8],
      [54.6, 8.6, 12.5, -46],
    ]
      .map(([x, y, l, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M${-l / 2} 0Q0 ${-l * 0.36} ${l / 2} 0Q0 ${l * 0.36} ${-l / 2} 0Z"/>`)
      .join('')}<ellipse cx="21.5" cy="56" rx="4.3" ry="5.5" transform="rotate(24 21.5 56)"/><ellipse cx="32" cy="50.6" rx="4" ry="5.2" transform="rotate(30 32 50.6)"/></g>`,
  bread: ({ fg, ko }) =>
    `<path d="M6.5 43C6.5 28.5 17.6 20 32 20s25.5 8.5 25.5 23c0 5.2-3.6 8.5-9.2 8.5H15.7C10.1 51.5 6.5 48.2 6.5 43Z" fill="${fg}"/>` +
    `<path d="M19.5 28.5l6.6 10M29.5 26l6.6 10M39.5 28.5l6.6 10" fill="none" stroke="${ko}" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M24 15c-2.2-3 2.2-4.2 0-7.4M32 13.5c-2.2-3 2.2-4.2 0-7.4M40 15c-2.2-3 2.2-4.2 0-7.4" fill="none" stroke="${fg}" stroke-width="2.1" stroke-linecap="round"/>`,
  moon: ({ fg }) =>
    `<path d="M39.5 6.5A26 26 0 1 0 57.6 42 21.5 21.5 0 0 1 39.5 6.5Z" fill="${fg}"/>` +
    `<path d="M49.5 12l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2Z" fill="${fg}"/><circle cx="57" cy="31" r="1.7" fill="${fg}"/>`,
  shell: ({ fg, ko }) =>
    `<path d="M32 53 8.5 26.5C11.5 14.5 20.5 7.5 32 7.5s20.5 7 23.5 19Z" fill="${fg}" stroke="${fg}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M25 52h14l-2.4 6.5h-9.2Z" fill="${fg}"/>` +
    `<path d="M32 49 14 22M32 49 22.5 13.5M32 49V10.5M32 49 41.5 13.5M32 49 50 22" fill="none" stroke="${ko}" stroke-width="1.8" stroke-linecap="round"/>`,
  rocket: ({ fg, ko }) =>
    `<path d="M32 4C40.5 12 43.5 24 42.5 41h-21C20.5 24 23.5 12 32 4Z" fill="${fg}"/>` +
    `<path d="M22 30 12.5 43l1 7.5L22 45ZM42 30l9.5 13-1 7.5L42 45Z" fill="${fg}"/>` +
    `<path d="M26 44h12l-6 15Z" fill="${fg}"/>` +
    `<circle cx="32" cy="22" r="5" fill="${ko}"/><path d="M27.5 36h9" stroke="${ko}" stroke-width="1.8" stroke-linecap="round"/>`,
  lantern: ({ fg, ko }) =>
    `<path d="M27.5 9a4.5 4.5 0 0 1 9 0" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M24 10h16l4 6H20Z" fill="${fg}"/>` +
    `<path d="M20.5 17h23c2.5 9 2.5 25 0 34h-23c-2.5-9-2.5-25 0-34Z" fill="${fg}"/>` +
    `<path d="M22 52h20v5H22Z" fill="${fg}"/>` +
    `<path d="M32 25c4.5 5 6 9 0 16-6-7-4.5-11 0-16Z" fill="${ko}"/>`,
  clock: ({ fg, ko }) =>
    `<circle cx="17" cy="11.5" r="6" fill="${fg}"/><circle cx="47" cy="11.5" r="6" fill="${fg}"/>` +
    `<circle cx="32" cy="35" r="24" fill="${fg}"/>` +
    `<g fill="none" stroke="${ko}" stroke-linecap="round" stroke-width="2.2">${spin(12, 30, (i) => (i % 3 ? `<path d="M32 15v2.4"/>` : `<path d="M32 14.5v5"/>`)).replace(/32 32/g, '32 35')}</g>` +
    `<path d="M32 35V22.5M32 35l9 5.5" fill="none" stroke="${ko}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="35" r="2.6" fill="${ko}"/>`,
  book: ({ fg, ko }) =>
    `<path d="M32 15C24 9.5 14 9.5 5.5 11.5v39c8.5-2 18.5-2 26.5 4ZM32 15c8-5.5 18-5.5 26.5-3.5v39c-8.5-2-18.5-2-26.5 4Z" fill="${fg}"/>` +
    `<path d="M32 15v39" fill="none" stroke="${ko}" stroke-width="1.8"/>` +
    `<path d="M11 21c5-1 10-.8 15 1M11 28.5c5-1 10-.8 15 1M11 36c5-1 10-.8 15 1M38 22c5-1.8 10-2 15-1M38 29.5c5-1.8 10-2 15-1M38 37c5-1.8 10-2 15-1" fill="none" stroke="${ko}" stroke-width="1.6" stroke-linecap="round"/>`,
  flame: ({ fg, ko }) =>
    `<path d="M32 4c3.5 12 18 18.5 18 37a18 18 0 0 1-36 0c0-8.5 4-13.5 8.5-16.5 0 6 2.6 9.5 6.5 10C25.5 24.5 27 13 32 4Z" fill="${fg}"/>` +
    `<path d="M32 34c4.5 4.2 7.5 7.4 7.5 12.2a7.5 7.5 0 0 1-15 0c0-4.8 3-8 7.5-12.2Z" fill="${ko}"/>`,
  bird: ({ fg, ko }) =>
    `<path d="M9 36c0-13 9.5-22 22-22 6.5 0 12 2.6 15.5 7L58 18.500l-7.5 9.300C50.8 30 51 32 51 34c0 11-9 19.5-21 19.500S9 46 9 36Z" fill="${fg}"/>` +
    `<path d="M20 37.500c5.5 6.5 14.5 7 21-.5" fill="none" stroke="${ko}" stroke-width="2.2" stroke-linecap="round"/><circle cx="41" cy="25" r="2.3" fill="${ko}"/>` +
    `<path d="M26 53v6M35 53v6" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round"/>`,
  heart: ({ fg, ko }) =>
    `<path d="M32 56C15 44.5 6.5 35 6.5 24.5 6.5 15.5 13 9.5 20.5 9.500c4.7 0 8.8 2.3 11.5 6.3 2.7-4 6.8-6.3 11.5-6.300C51 9.5 57.5 15.5 57.5 24.5 57.5 35 49 44.5 32 56Z" fill="${fg}"/>` +
    `<path d="M15 23.500c.4-3.8 2.8-6.3 6-6.9" fill="none" stroke="${ko}" stroke-width="2.4" stroke-linecap="round"/>`,
  cloud: ({ fg }) =>
    `<path d="M17 40a11 11 0 0 1 1.4-21.900A15 15 0 0 1 47 15.5 12.5 12.5 0 0 1 47.5 40Z" fill="${fg}"/>` +
    `<path d="M20 47.500l-3 7M32 47.500l-3 7M44 47.500l-3 7" fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round"/>`,
  star: ({ fg }) =>
    `<path d="M32 6l7.3 16.2 17.7 2-13.2 12 3.7 17.400L32 44.8 16.5 53.600l3.7-17.400L7 24.200l17.7-2Z" fill="${fg}" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/>`,
  hand: ({ fg, ko }) =>
    `<g fill="none" stroke="${fg}" stroke-width="7.6" stroke-linecap="round"><path d="M20.5 33V16M29 31V10.500M37.5 31V12.500M46 34V19"/></g>` +
    `<path d="M16.7 30h33.100v9c0 10.5-7.3 18.5-17.3 18.5-6.5 0-10.8-2.8-14.5-8.500L8.5 34.500c-1.8-2.8 1.8-6 4.5-3.500l3.7 3.500Z" fill="${fg}"/>` +
    `<path d="M26 43c3.8 3.3 9.8 3.3 13.6 0" fill="none" stroke="${ko}" stroke-width="2" stroke-linecap="round"/>`,
  ball: ({ fg, ko }) =>
    `<circle cx="32" cy="32" r="25" fill="${fg}"/>` +
    `<g fill="none" stroke="${ko}" stroke-width="2.4" stroke-linecap="round"><path d="M11 20c12 5 30 5 42 0M11 44c12-5 30-5 42 0"/></g><circle cx="32" cy="32" r="4.6" fill="${ko}"/>`,
  house: ({ fg, ko }) =>
    `<path d="M32 6.5 58 28.500h-7V55H13V28.500H6Z" fill="${fg}" stroke="${fg}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M26.5 55V41a5.5 5.5 0 0 1 11 0v14Z" fill="${ko}"/><circle cx="32" cy="26.5" r="4" fill="${ko}"/>`,
  kite: ({ fg, ko }) =>
    `<path d="M33 4.5 51 23 33 45 15 23Z" fill="${fg}" stroke="${fg}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M33 6v37M16.5 23h33" fill="none" stroke="${ko}" stroke-width="1.8" stroke-linecap="round"/>` +
    `<path d="M33 46c-4 4 4 6.5 0 10.5-2 2-5.5 2.5-8 1.5" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M25.5 49.500l7 1.500M27 56l6-2.5" fill="none" stroke="${fg}" stroke-width="2.2" stroke-linecap="round"/>`,
  note: ({ fg }) =>
    `<path d="M24 46V13l27-6v33" fill="none" stroke="${fg}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M24 22.500l27-6" fill="none" stroke="${fg}" stroke-width="4.2" stroke-linecap="round"/>` +
    `<ellipse cx="17" cy="47.5" rx="8.5" ry="6.8" transform="rotate(-18 17 47.5)" fill="${fg}"/><ellipse cx="44" cy="41.5" rx="8.5" ry="6.8" transform="rotate(-18 44 41.5)" fill="${fg}"/>`,
  wave: ({ fg }) =>
    `<g fill="none" stroke="${fg}" stroke-linecap="round" stroke-width="4.6"><path d="M5 22c6.5-7 12-7 18 0s11.5 7 18 0 11.5-7 18 0"/><path d="M5 35c6.5-7 12-7 18 0s11.5 7 18 0 11.5-7 18 0" opacity=".8"/><path d="M5 48c6.5-7 12-7 18 0s11.5 7 18 0 11.5-7 18 0" opacity=".6"/></g>`,
  fruit: ({ fg, ko }) =>
    `<circle cx="32" cy="36" r="22" fill="${fg}"/>` +
    `<path d="M32 15c0-4 1.5-7 4.5-9" fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<path d="M35.5 11.500c5-5.5 12-5.5 16.5-2-3 6-10.5 7.5-16.5 2Z" fill="${fg}"/>` +
    `<path d="M18.5 32c1.2-5.5 4.8-9.3 9.5-10.5" fill="none" stroke="${ko}" stroke-width="2.4" stroke-linecap="round"/>`,
  boat: ({ fg, ko }) =>
    `<path d="M30 6v33H10.500C17 31 25 19 30 6Z" fill="${fg}"/><path d="M35 14c8 6.5 13.5 15 16.5 25H35Z" fill="${fg}"/>` +
    `<path d="M6 44h52c-2.5 8-8 12.5-16 12.500H22C14 56.5 8.5 52 6 44Z" fill="${fg}"/>` +
    `<path d="M15 49.500h34" fill="none" stroke="${ko}" stroke-width="1.8" stroke-linecap="round"/>`,
}

/** Inner SVG markup of an emblem (for `dangerouslySetInnerHTML` inside a 64 × 64 viewBox). */
export const emblemMarkup = (name: Emblem, fg: string, ko: string) => DRAW[name]({ fg, ko })

const maskCache = new Map<Emblem, string>()
/**
 * The emblem as a CSS mask image: opaque where there is foil, clear where the cloth shows through.
 * The element that wears it is painted with the foil gradient, so the light that crosses the lettering crosses the emblem too.
 */
export function emblemMask(name: Emblem): string {
  let url = maskCache.get(name)
  if (!url) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">${DRAW[name]({ fg: '#fff', ko: '#000' })}</mask></defs><rect width="64" height="64" fill="#fff" mask="url(#m)"/></svg>`
    url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    maskCache.set(name, url)
  }
  return url
}

const urlCache = new Map<string, string>()
/** The emblem as a picture in one colour (a data address), for drawing on a canvas: clear where the cloth shows through. */
export function emblemUrl(name: Emblem, colour: string): string {
  const key = `${name}|${colour}`
  let url = urlCache.get(key)
  if (!url) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">${DRAW[name]({ fg: '#fff', ko: '#000' })}</mask></defs><rect width="64" height="64" fill="${colour}" mask="url(#m)"/></svg>`
    url = `data:image/svg+xml,${encodeURIComponent(svg)}`
    urlCache.set(key, url)
  }
  return url
}

/** A half-drop repeat of the emblem as a CSS background image (the pattern stamped all over a cover board). */
export function emblemPattern(name: Emblem, fg: string, ko: string): string {
  const one = DRAW[name]({ fg, ko })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><g transform="translate(9 9) scale(.47)">${one}</g><g transform="translate(57 57) scale(.47)">${one}</g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}
