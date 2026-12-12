import { emblemUrl } from '@/library/emblems'
import { mix } from '@/library/engine'
import { motifOf } from '@/library/motifs'
import type { Emblem } from '@/library/types'

/**
 * The look of a book that has no pictures yet (owner's brief, 12 Dec 2026): its pages are typographic pages on warm
 * paper, with the story's own colour and motif (src/library/motifs.ts, the same as its cover on the shelf) as a quiet
 * ornament. Shared by the resting page (TypePage.tsx, real DOM) and the page painted for a turn (paint.ts).
 */
export type TypeLook = {
  emblem: Emblem
  /** The story's colour, deep enough to draw fine ornaments with. */
  tint: string
  /** The page: warm paper with a breath of the story's colour. */
  paper: string
  /** The cover's ground and its soft light disc. */
  ground: string
  disc: string
  /** The motif in the tint, as a picture for the canvas. */
  emblemUrl: string
}

const WARM = '#fff9ec'
/** A cover's ground: the story's colour as a clean pastel (mixed toward a warm white, so blues do not turn grey). */
export const coverGround = (colour: string) => mix(colour, '#fffaf2', 0.76)
export const coverDiscColour = (colour: string) => mix(colour, '#fffdf8', 0.92)
export const coverTint = (colour: string) => mix(colour, '#12313a', 0.22)

export function typeLookOf(storyId: string): TypeLook {
  const { emblem, colour } = motifOf(storyId)
  const tint = coverTint(colour)
  return { emblem, tint, paper: mix(colour, WARM, 0.965), ground: coverGround(colour), disc: coverDiscColour(colour), emblemUrl: emblemUrl(emblem, tint) }
}

/** Opacity of the ornaments (one place, so the DOM and the canvas agree). */
export const ORNAMENT = { corner: 0.09, top: 0.85, topFirst: 1, rule: 0.55, folio: 0.6 } as const
/**
 * The designed cover of a book without pictures: where its motif and title sit (page CSS px). The disc, the title
 * and the notes are placed as one group in the middle of the page, whatever its shape.
 */
export const COVER = { frame: 0.045, disc: 0.46, discMaxH: 0.34, emblem: 0.6 } as const
export function coverLayout(w: number, h: number) {
  const d = Math.round(Math.min(w * COVER.disc, h * COVER.discMaxH))
  const gap = Math.round(h * 0.06)
  const words = Math.round(Math.min(h * 0.3, 190))
  const y = Math.max(Math.round(h * 0.07), Math.round((h - d - gap - words) / 2))
  return { d, x: Math.round((w - d) / 2), y, titleTop: y + d + gap }
}
