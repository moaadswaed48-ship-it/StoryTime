import type { MetaDescriptor } from 'react-router'
import { LANGS, type Lang } from '@/i18n/config'
import type { LangData } from '@/i18n/use-dict'
import { absoluteUrl, alternates, localPath } from './paths'

const base = import.meta.env.BASE_URL

/** Open Graph locales (language_TERRITORY), for share previews. */
const OG_LOCALE: Record<Lang, string> = { ar: 'ar_AR', he: 'he_IL', en: 'en_GB', da: 'da_DK' }

/**
 * Title, description, canonical and reciprocal hreflang for a pre-rendered public page, plus its share preview
 * (Open Graph and Twitter): the page's own words, and the language's share picture (public/brand/share-<lang>.jpg,
 * 1200 × 630: the family picture, the mark and the landing headline, drawn by scripts/brand/build-icons.mjs).
 */
export function pageMeta(o: { lang: Lang; page: string; title: string; description: string; siteName: string; pictureAlt?: string }): MetaDescriptor[] {
  const canonical = absoluteUrl(__SITE_ORIGIN__, base, localPath(o.lang, o.page))
  const picture = absoluteUrl(__SITE_ORIGIN__, base, `/brand/share-${o.lang}.jpg`)
  const title = o.page ? `${o.title} · ${o.siteName}` : `${o.siteName} · ${o.title}`
  return [
    { title },
    { name: 'description', content: o.description },
    { tagName: 'link', rel: 'canonical', href: canonical },
    ...alternates(__SITE_ORIGIN__, base, o.page).map((a) => ({ tagName: 'link', rel: 'alternate', hrefLang: a.hrefLang, href: a.href })),
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: o.siteName },
    { property: 'og:title', content: title },
    { property: 'og:description', content: o.description },
    { property: 'og:url', content: canonical },
    { property: 'og:locale', content: OG_LOCALE[o.lang] },
    ...LANGS.filter((l) => l !== o.lang).map((l) => ({ property: 'og:locale:alternate', content: OG_LOCALE[l] })),
    { property: 'og:image', content: picture },
    { property: 'og:image:type', content: 'image/jpeg' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: o.pictureAlt ?? o.siteName },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: o.description },
    { name: 'twitter:image', content: picture },
    { name: 'twitter:image:alt', content: o.pictureAlt ?? o.siteName },
  ]
}

/**
 * Structured data for a language's home page: only what is true of the site today (its name, address and language).
 * No organisation details, prices, ratings or reviews: the business details are not set and nothing is sold yet.
 */
export function websiteJsonLd(lang: Lang, siteName: string): MetaDescriptor {
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      url: absoluteUrl(__SITE_ORIGIN__, base, localPath(lang)),
      inLanguage: lang,
    },
  }
}

/**
 * Pages that must never be indexed (the signed-in app, the lab). In a NOINDEX build the root layout already puts
 * a site-wide robots tag on every page, so none is added here.
 */
export const privateMeta = (title: string): MetaDescriptor[] => [{ title }, ...(__NOINDEX__ ? [] : [{ name: 'robots', content: 'noindex' }])]

/** The `/:lang` layout's data, as seen from a child route's `meta` function. */
export function langData(matches: ReadonlyArray<{ id: string; loaderData?: unknown } | undefined>): LangData | undefined {
  return matches.find((m) => m?.id === 'lang')?.loaderData as LangData | undefined
}
