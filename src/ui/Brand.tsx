import { BRAND_INK, BRAND_PAPER, SYMBOL_VIEWBOX, symbolMarkup, WORDMARK_PATH, WORDMARK_VIEWBOX } from './brand-mark'

/**
 * The brand mark on a page (src/ui/brand-mark.ts holds the shapes). The symbol and the word are pictures, so the
 * name is always given to screen readers as real text by `BrandLockup`. In a right-to-left header the symbol stands
 * at the reading side (the right) and the Latin word follows it: the pair mirrors, the shapes never do.
 */
export function BrandSymbol({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox={SYMBOL_VIEWBOX} className={className} aria-hidden="true" focusable="false"
      dangerouslySetInnerHTML={{ __html: onDark ? symbolMarkup(BRAND_PAPER, BRAND_INK) : symbolMarkup(BRAND_INK, 'var(--brand-gap, #fffdf8)') }} />
  )
}

export function BrandWordmark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path d={WORDMARK_PATH} fill="currentColor" />
    </svg>
  )
}

/** Symbol and word together. `name` is the site's name from the dictionary (read aloud; the pictures are silent). */
export function BrandLockup({ name, size = 'md', onDark = false, className = '', wordClass = '' }: { name: string; size?: 'sm' | 'md' | 'lg'; onDark?: boolean; className?: string; /** Extra classes for the word alone (the header hides it on the very narrowest phones). */ wordClass?: string }) {
  const s = size === 'lg' ? ['h-12', 'h-8', 'gap-3'] : size === 'sm' ? ['h-6', 'h-[0.95rem]', 'gap-1.5'] : ['h-9', 'h-[1.45rem]', 'gap-2']
  return (
    <span className={`inline-flex items-center ${s[2]} ${className}`} data-brand="">
      <BrandSymbol className={`${s[0]} w-auto shrink-0`} onDark={onDark} />
      {/* The word sits a touch low so its x-height centres on the symbol, not its box. */}
      <BrandWordmark className={`${s[1]} w-auto shrink-0 translate-y-[6%] ${wordClass}`} />
      <bdi className="sr-only">{name}</bdi>
    </span>
  )
}
