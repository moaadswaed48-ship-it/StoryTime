/**
 * The 3D family: nine rigged models made free of charge from the approved cast sheets (scripts/3d-pilot).
 * LICENCE: the shapes come from the open Hunyuan3D-2mv model, whose licence does not cover the EU, the UK or South
 * Korea. These models must be swapped for clean-licence ones before any Danish or EU launch (docs/SKILLS.md).
 */
export const FAMILY_IDS = ['sari', 'maya', 'amir', 'lulu', 'mama', 'baba', 'teta', 'jiddo', 'layla'] as const
export type FamilyId = (typeof FAMILY_IDS)[number]

/**
 * How tall each one stands on the stage, as a share of the tallest (all models are built 1.1 units tall). Shown one
 * at a time, the small ones stand a little larger than life so their faces stay readable.
 */
export const FAMILY_SCALE: Record<FamilyId, number> = { sari: 0.94, maya: 0.94, amir: 0.94, lulu: 0.86, mama: 1, baba: 1, teta: 0.95, jiddo: 1, layla: 1 }

const MODELS = import.meta.glob('./models/*.glb', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const STILLS = import.meta.glob('./stills/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

/** True once this character's model has been built and added to the repository. */
export const hasModel = (id: FamilyId) => `./models/${id}.glb` in MODELS
export const modelUrl = (id: FamilyId) => MODELS[`./models/${id}.glb`]
/** Pre-drawn picture of one gesture's best moment, for visitors without WebGL and while a model is on its way. */
export const stillUrl = (id: FamilyId, act: string) => STILLS[`./stills/${id}-${act}.webp`] ?? STILLS[`./stills/${id}-idle.webp`]
