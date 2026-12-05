/**
 * Words of the public landing page (src/routes/landing.tsx). Part of the typed dictionaries (schema.ts → Dict.landing):
 * a missing key in any language fails the type check. Same rules as schema.ts: Modern Standard Arabic, parents and
 * teachers addressed without assuming gender, Western digits. Every claim must be true of the build today (CLAUDE.md
 * rule 4); the lines to revisit as production lands are listed in docs/landing/COPY-NOTES.md.
 */

/** `picture` is the text alternative of the part's picture on the landing page. */
type Part = { name: string; text: string; picture: string }
type Value = { value: string; group: string; text: string }
type Step = { title: string; text: string }
type QA = { q: string; a: string }
/** Exactly nine questions in every language. */
type Nine<T> = [T, T, T, T, T, T, T, T, T]

export type LandingDict = {
  hero: {
    /** Seven words or fewer. */
    title: string
    lead: string
    /** Honest line beside the headline: what is ready today, and what is still being made (CLAUDE.md rule 4). */
    note: string
    primary: string
    secondary: string
    /** Text alternative of the hero picture (the owner's book-mountain picture). */
    pictureAlt: string
  }
  /** "What is inside every story", shown through the pilot A04. */
  inside: {
    title: string
    lead: string
    /** A04's title in this language, exactly as the story file has it. */
    storyTitle: string
    storyGroup: string
    storyLine: string
    excerptLabel: string
    /**
     * The one story excerpt allowed in public HTML: page 5 of A04, copied exactly from
     * content/stories/a04/<lang>.json (a test fails if the two drift apart).
     */
    excerpt: string
    read: Part
    listen: Part
    watch: Part
    do: Part
  }
  /** The recurring cast (docs/film/cast/CAST.md): the family picture and the nine names. */
  friends: {
    title: string
    lead: string
    pictureAlt: string
    names: Record<'sari' | 'maya' | 'amir' | 'lulu' | 'mama' | 'baba' | 'teta' | 'jiddo' | 'layla', string>
  }
  /** The 3D stage: the Sari model (stand, wave, run) and the code-built figures (src/hero3d/HeroStage.tsx labels). */
  stage: {
    title: string
    /** True with the 3D model and with only his picture; the how-to lives in `hint` beside the model. */
    lead: string
    sariLabel: string
    /** Text alternative of Sari's picture, shown in place of the 3D model when the device cannot draw 3D. */
    stillAlt: string
    hint: string
    stand: string
    wave: string
    run: string
    othersTitle: string
    othersLead: string
    labels: {
      stage: string
      choose: string
      move: string
      next: string
      previous: string
      gestures: Record<'wave' | 'dance' | 'jump' | 'clap' | 'spin' | 'bow' | 'cheer' | 'think' | 'peek' | 'hug', string>
    }
  }
  values: {
    title: string
    lead: string
    elders: Value
    classmates: Value
    mother: Value
    numbers: Value
    adultNote: string
  }
  /** A tap-to-open part on the landing page: the title, `summary` and the chart's `label` stay visible when closed. */
  evidence: {
    title: string
    /** One line under the title, visible while the part is closed. */
    summary: string
    chart: {
      title: string
      /** The fixed label inside the graphic: an illustration with sample numbers, not study results. */
      label: string
      xAxis: string
      yAxis: string
      xStart: string
      xEnd: string
      yLow: string
      yHigh: string
      /** The text alternative read by screen readers. */
      alt: string
    }
    researchTitle: string
    who: { text: string; source: string }
    durlak: { text: string; source: string }
    jones: { text: string; source: string }
    scope: string
    ownStudy: string
  }
  steps: {
    title: string
    one: Step
    two: Step
    three: Step
  }
  ages: {
    title: string
    '2-3': string
    '4-5': string
    '6-8': string
    planned: string
  }
  plans: {
    title: string
    lead: string
    noRenew: string
    cta: string
  }
  /** A tap-to-open part on the landing page; the Help page shows the same questions. */
  faq: {
    title: string
    /** One line under the title, visible while the part is closed: what the questions cover. */
    summary: string
    items: Nine<QA>
  }
}
