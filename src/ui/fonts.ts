/**
 * The Arabic font for the whole site: Noto Naskh Arabic (owner's choice, 4 Dec 2026), self-hosted through
 * @fontsource (imported in src/app.css). Keep in step with `--font-arabic` in src/app.css; code that paints text
 * on a canvas (the book reader) cannot read a CSS variable that may not apply to it, so it uses this.
 */
export const ARABIC_FONT = "'Noto Naskh Arabic', system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans', 'Noto Sans Arabic', 'DejaVu Sans', sans-serif"

/** Resolves once the Arabic faces the reader paints with are loaded (or at once where the font API is missing). */
export function arabicFontReady(): Promise<unknown> {
  if (typeof document === 'undefined' || !document.fonts?.load) return Promise.resolve()
  return Promise.all([document.fonts.load("400 20px 'Noto Naskh Arabic'", 'بت'), document.fonts.load("600 20px 'Noto Naskh Arabic'", 'بت')]).catch(() => undefined)
}
