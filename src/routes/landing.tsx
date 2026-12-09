import { useId, useRef, type ReactNode } from 'react'
import { data, useLoaderData } from 'react-router'
import { lengthPriced, PRICES } from '@/data/prices'
import { usePublicPrices } from '@/features/commerce/usePrices'
import { PASS_MONTHS } from '@/data/types'
import { castById } from '@/cast/cast'
import { Ranges } from '@/features/landing/Faq'
import { FoldSection, Questions } from '@/features/landing/Fold'
import { Friends } from '@/features/landing/Friends'
import { Hero } from '@/features/landing/Hero'
import { ImpactChart } from '@/features/landing/ImpactChart'
import { Inside } from '@/features/landing/Inside'
import { Stage3D } from '@/features/landing/Stage3D'
import { Icon } from '@/features/landing/icons'
import { useMotionOk, useScrollLife } from '@/features/landing/motion'
import '@/features/landing/landing.css'
import { isLang } from '@/i18n/config'
import { loadLanding } from '@/i18n/landing'
import { useLang } from '@/i18n/use-dict'
import { langData, pageMeta, websiteJsonLd } from '@/seo/meta'
import { localPath } from '@/seo/paths'
import { OfflineBanner } from '@/ui/Banners'
import { ButtonLink, PlaceholderTag, TextLink } from '@/ui/controls'
import { SiteFooter } from '@/ui/SiteFooter'
import { SiteHeader } from '@/ui/SiteHeader'
import type { Route } from './+types/landing'

export const meta: Route.MetaFunction = ({ matches }) => {
  const d = langData(matches)
  if (!d) return []
  return [
    ...pageMeta({ lang: d.lang, page: '', title: d.dict.pages.landing.title, description: d.dict.pages.landing.description, siteName: d.dict.common.siteName }),
    websiteJsonLd(d.lang, d.dict.common.siteName),
  ]
}

async function load(lang: string | undefined) {
  if (!isLang(lang)) throw data(null, { status: 404 })
  return { landing: await loadLanding(lang) }
}
/** The landing words load here, not in the shared dictionary, so other pages never carry them (src/i18n/landing.ts). */
export const loader = ({ params }: Route.LoaderArgs) => load(params.lang)
export const clientLoader = ({ params }: Route.ClientLoaderArgs) => load(params.lang)

/** Sources for the research lines (docs/research/ages-raw.md: WHO in section C, the two studies in section F). */
const SOURCES = {
  who: 'https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more',
  durlak: 'https://pubmed.ncbi.nlm.nih.gov/21291449/',
  jones: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4605168',
} as const

/** The code-built 3D friends on the stage (src/hero3d): cast members with a sheet in src/cast/cast.ts. Sari stands beside them as the model of the first build. */
const STAGE_FRIENDS = ['maya', 'lulu', 'hala', 'karim', 'widad', 'nabil', 'salma'].map((id) => castById(id))

/**
 * The public landing page. Its look is its own (features/landing/landing.css, everything under `.lp`): a golden,
 * picture-led page that does not look like the app, with no shelf (the shelf lives inside the app).
 * Order: the owner's book-mountain hero · the family of friends · the 3D stage · what is inside a story (A04) ·
 * values · evidence · how it works · ages · passes · questions · the way in.
 * Every moving part has a rest state (features/landing/motion.ts). The only story text in this public page is the
 * one A04 excerpt in the dictionary (checked by e2e/stage4b1); the pictures are drawn for this page, not book pages.
 */
export default function Landing() {
  const { lang, dict } = useLang()
  const t = useLoaderData<typeof loader>().landing
  const c = dict.commerce
  const signUp = localPath(lang, 'sign-up')
  const plans = localPath(lang, 'plans')
  // Live prices once the page runs (the owner sets them in the owner's area); the pre-rendered page uses the static list.
  const { prices } = usePublicPrices()
  const live = prices ?? PRICES
  const root = useRef<HTMLDivElement>(null)
  const motion = useMotionOk()
  useScrollLife(root, motion)

  return (
    <div ref={root} className="lp">
      <OfflineBanner />
      <SiteHeader />
      <main id="main">
        {/* 1. Hero: the promise, one main action and one secondary (the "what is ready" line is at the end of the page). */}
        <Hero t={t.hero} motion={motion}>
          <div className="lp-actions lp-in">
            <ButtonLink to={signUp} className="lp-cta">
              {t.hero.primary}
              <Icon name="arrow" className="lp-cta__arrow" />
            </ButtonLink>
            <ButtonLink to={plans} variant="secondary" className="lp-cta lp-cta--ghost">{t.hero.secondary}</ButtonLink>
          </div>
          <p className="lp-hero__trial lp-in">
            <Icon name="check" />
            {c.plans.trialLead}
          </p>
        </Hero>

        {/* 2. The friends children meet again and again. */}
        <Friends t={t.friends} />

        {/* 3. The 3D stage: Sari (the model of the first build) and the code-built friends. */}
        <Stage3D lang={lang} t={t.stage} sheets={STAGE_FRIENDS} />

        {/* 4. What is inside every story, shown through one real story (A04). */}
        <Inside t={t.inside} lang={lang} motion={motion} />

        {/* 5. Values, with real examples from the stories. */}
        <Block title={t.values.title} lead={t.values.lead} className="lp-values">
          <ul className="lp-cards lp-cards--2">
            {(['elders', 'classmates', 'mother', 'numbers'] as const).map((k, i) => (
              <li key={k} className={`lp-card lp-card--${k}`} data-reveal style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
                <h3 className="lp-h3">
                  {t.values[k].value} <span className="lp-chip"><bdi>{t.values[k].group}</bdi></span>
                </h3>
                <p>{t.values[k].text}</p>
              </li>
            ))}
          </ul>
          <p className="lp-muted" data-reveal>{t.values.adultNote}</p>
        </Block>

        {/* 6. Evidence, a tap-to-open part: closed, it still shows its one-line summary and the honest "sample numbers" label. */}
        <FoldSection
          title={t.evidence.title}
          className="lp-evidence lp-night"
          testId="evidence-fold"
          peek={
            <>
              <p className="lp-lead">{t.evidence.summary}</p>
              <p role="note" className="lp-evidence__label" data-testid="impact-label">{t.evidence.chart.label}</p>
            </>
          }
        >
          <div className="lp-evidence__grid">
            <div className="lp-evidence__chart">
              <ImpactChart words={t.evidence.chart} showLabel={false} />
            </div>
            <div className="lp-evidence__txt">
              <h3 className="lp-h3">{t.evidence.researchTitle}</h3>
              <ul>
                {(['who', 'durlak', 'jones'] as const).map((k) => (
                  <li key={k}>
                    <p>{t.evidence[k].text}</p>
                    <a href={SOURCES[k]} rel="noopener">{t.evidence[k].source}</a>
                  </li>
                ))}
              </ul>
              <p className="lp-evidence__scope">{t.evidence.scope}</p>
              <p className="lp-evidence__own">{t.evidence.ownStudy}</p>
            </div>
          </div>
        </FoldSection>

        {/* 7. How it works. */}
        <Block title={t.steps.title} className="lp-steps">
          <ol className="lp-steplist">
            {(['one', 'two', 'three'] as const).map((k, i) => (
              <li key={k} data-reveal style={{ transitionDelay: `${i * 110}ms` }}>
                <span aria-hidden="true" className="lp-steplist__n">{i + 1}</span>
                <h3 className="lp-h3">{t.steps[k].title}</h3>
                <p><Ranges text={t.steps[k].text} /></p>
              </li>
            ))}
          </ol>
          <div data-reveal>
            <ButtonLink to={signUp} className="lp-cta">
              {t.hero.primary}
              <Icon name="arrow" className="lp-cta__arrow" />
            </ButtonLink>
          </div>
        </Block>

        {/* 8. The age groups. */}
        <Block title={t.ages.title} className="lp-ages">
          <dl className="lp-cards lp-cards--3">
            {(['2-3', '4-5', '6-8'] as const).map((g, i) => (
              <div key={g} className={`lp-card lp-age lp-age--${i + 1}`} data-reveal style={{ transitionDelay: `${i * 110}ms` }}>
                <dt><bdi>{c.groups[g]}</bdi></dt>
                <dd>{t.ages[g]}</dd>
              </div>
            ))}
          </dl>
          <p className="lp-muted">{t.ages.planned}</p>
        </Block>

        {/* 9. Plans teaser: no prices until the owner sets them; the law's cancellation link and methods. */}
        <Block title={t.plans.title} lead={t.plans.lead} className="lp-plans">
          <div className="lp-plans__grid">
            <div className="lp-plans__box" data-reveal>
              <ul className="lp-passes">
                {PASS_MONTHS.map((m) => (
                  <li key={m}>
                    <span className="lp-passes__len">{c.months[m]}</span>
                    {/* Decided per length (review 26 Nov, finding 9): no group priced, some, or all (then the plans page has the prices). */}
                    {lengthPriced(live, m) !== 'all' && (
                      <span className="lp-passes__price" data-testid={`teaser-${m}`}>
                        {lengthPriced(live, m) === 'none' ? c.plans.priceNotSet : c.plans.priceSetSome} <PlaceholderTag>{c.plans.placeholderBadge}</PlaceholderTag>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <ul className="lp-ticks">
                <li><Icon name="check" /><strong>{t.plans.noRenew}</strong></li>
                <li><Icon name="check" />{c.plans.factCancel}</li>
              </ul>
              <div>
                <ButtonLink to={plans} variant="secondary" className="lp-cta lp-cta--ghost">{t.plans.cta}</ButtonLink>
              </div>
            </div>
            {/* Consumer Protection Law 14ט(ב): a clearly labelled cancellation link on the home page, with the methods beside it. */}
            <aside className="lp-cancel" data-reveal>
              <TextLink to={localPath(lang, 'cancel-purchase')} className="text-lg font-semibold">{c.cancel.homeLink}</TextLink>
              <p>{c.cancel.homeMethods}</p>
            </aside>
          </div>
        </Block>

        {/* 10. Questions and answers (also on the Help page), a tap-to-open part; one answer open at a time. */}
        <FoldSection title={t.faq.title} className="lp-faq" testId="faq-fold" peek={<p className="lp-lead">{t.faq.summary}</p>}>
          <Questions items={t.faq.items} />
        </FoldSection>

        {/* 11. The way in: the trial once more, No new claim: the headline and the trial line from above. */}
        <section aria-label={t.hero.primary} className="lp-close lp-night">
          <div className="lp-wrap lp-close__in" data-reveal>
            <p className="lp-close__title">{t.hero.title}</p>
            <p className="lp-close__lead">{c.plans.trialLead}</p>
            <ButtonLink to={signUp} className="lp-cta lp-cta--sun">
              {t.hero.primary}
              <Icon name="arrow" className="lp-cta__arrow" />
            </ButtonLink>
            {/* The honest line about what is ready today and what is still being made (CLAUDE.md rule 4). It used to
                sit under the hero buttons and push the picture off the first phone screen (panel 9 Dec, finding 6). */}
            <p role="note" data-testid="hero-note" className="lp-ready">{t.hero.note}</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

/** One landing section: a heading, an optional lead line, then its content. */
function Block({ title, lead, className = '', children }: { title: string; lead?: string; className?: string; children: ReactNode }) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={`lp-block ${className}`}>
      <div className="lp-wrap">
        <div className="lp-head" data-reveal>
          <h2 id={id} className="lp-h2">{title}</h2>
          {lead && <p className="lp-lead"><Ranges text={lead} /></p>}
        </div>
        {children}
      </div>
    </section>
  )
}
