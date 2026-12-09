import type { Lang } from './config'

/**
 * The few words shown when the language's own dictionary could not be loaded at all (a dropped connection, a file the
 * host answered with an error twice; panel 9 Dec, finding 22). They live here, typed for all four languages, because
 * the dictionary they would normally come from is the very thing that failed. Kept tiny: they ship with every page.
 */
export type BootDict = { title: string; lead: string; retry: string }

export const BOOT: Record<Lang, BootDict> = {
  ar: { title: 'لم تكتمل الصفحة', lead: 'لم يصل جزء من الصفحة، وغالبًا ما يكون السبب انقطاعًا قصيرًا في الاتصال.', retry: 'المحاولة من جديد' },
  he: { title: 'הדף לא נטען עד הסוף', lead: 'חלק מהדף לא הגיע, בדרך כלל בגלל ניתוק קצר בחיבור.', retry: 'לנסות שוב' },
  en: { title: 'The page did not finish loading', lead: 'Part of the page did not arrive, usually because of a short break in the connection.', retry: 'Try again' },
  da: { title: 'Siden blev ikke færdig med at indlæse', lead: 'En del af siden kom ikke frem, som regel på grund af et kort brud på forbindelsen.', retry: 'Prøv igen' },
}
