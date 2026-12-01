/** Small line pictures for the landing page, drawn here (no icon font, no emoji). They take the text colour. */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export type PartIcon = 'read' | 'listen' | 'watch' | 'do'

export function Icon({ name, className }: { name: PartIcon | 'arrow' | 'check'; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {name === 'read' && <path {...P} d="M12 6.5C10 5 7 4.6 3.5 5v13c3.500-.4 6.500 0 8.500 1.500 2-1.500 5-1.900 8.500-1.500V5C17 4.600 14 5 12 6.500Zm0 0v13" />}
      {name === 'listen' && <path {...P} d="M4 10v4m4-7v10m4-13v16m4-12v8m4-6v4" />}
      {name === 'watch' && <path {...P} d="M4 5.500h16a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 17V7A1.500 1.500 0 0 1 4 5.500Zm6 3.500v6l5-3-5-3Z" />}
      {name === 'do' && <path {...P} d="M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17Zm0 4.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />}
      {name === 'arrow' && <path {...P} strokeWidth={2.3} d="M5 12h14m-6-6 6 6-6 6" />}
      {name === 'check' && <path {...P} strokeWidth={2.4} d="m5 12.500 4.500 4.500L19 7.500" />}
    </svg>
  )
}
