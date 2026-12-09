import type { ReactNode } from 'react'
import { useLang } from '@/i18n/use-dict'
import { OfflineBanner } from './Banners'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** A placeholder public page: header, a visible "placeholder" notice, a title and a line of text. */
export function Page({ title, children }: { title: string; children?: ReactNode }) {
  const { dict } = useLang()
  return (
    <>
      <OfflineBanner />
      <SiteHeader />
      <main id="main" className="mx-auto max-w-5xl px-4 py-10">
        <p role="note" className="mb-6 inline-block rounded-full bg-ink/8 px-3 py-1 text-sm text-ink-muted">
          {dict.common.placeholder}
        </p>
        <h1 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h1>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
