import { useSearchParams } from 'react-router'
import { FAMILY_IDS, hasModel, type FamilyId } from '@/family3d/cast'
import { FamilyStage, type FamilyMode } from '@/family3d/FamilyStage'

const FACES = import.meta.glob('../features/landing/assets/face-*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const faces = Object.fromEntries(FAMILY_IDS.map((id) => [id, FACES[`../features/landing/assets/face-${id}.webp`]])) as Record<FamilyId, string>
const names: Record<FamilyId, string> = { sari: 'Sari', maya: 'Maya', amir: 'Amir', lulu: 'Lulu', mama: 'Mama Hala', baba: 'Baba Karim', teta: 'Teta Widad', jiddo: 'Jiddo Nabil', layla: 'Teacher Layla' }
const labels = {
  stage: 'Story characters',
  choose: 'Choose a character',
  move: 'Make the character move',
  next: 'Next character',
  previous: 'Previous character',
  gestures: { wave: 'Wave', dance: 'Dance', jump: 'Jump', clap: 'Clap', spin: 'Spin', bow: 'Bow', cheer: 'Cheer', think: 'Think', peek: 'Peek-a-boo', hug: 'Hug' },
}

/**
 * 3D family lab: all nine models made free of charge from the approved sheets (scripts/3d-pilot), on the stage the
 * landing page uses. ?mode=live|still|flat forces a mode; ?who=teta starts on one of them; ?qa=1 exposes
 * window.__family for the screenshot script (scripts/3d-pilot/capture.mjs).
 */
export default function FamilyLab() {
  const [params] = useSearchParams()
  const asked = params.get('mode')
  const mode = asked === 'live' || asked === 'still' || asked === 'flat' ? (asked as FamilyMode) : undefined
  const who = (FAMILY_IDS as readonly string[]).includes(params.get('who') ?? '') ? (params.get('who') as FamilyId) : undefined
  return (
    <main className="flex flex-col items-center gap-4 p-3 pb-10">
      <FamilyStage ids={FAMILY_IDS.filter(hasModel)} names={names} faces={faces} labels={labels} initial={who} mode={mode} debug={params.get('qa') === '1'} />
      <p className="max-w-prose text-center text-sm text-ink-muted">The family in 3D, made free of charge from the approved sheets (9 Dec 2026). Drag to turn; tap to wave.</p>
    </main>
  )
}
