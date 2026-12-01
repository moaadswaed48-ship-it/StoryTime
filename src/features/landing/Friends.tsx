import type { LandingDict } from '@/i18n/landing-schema'
import amir from './assets/face-amir.webp?url'
import baba from './assets/face-baba.webp?url'
import jiddo from './assets/face-jiddo.webp?url'
import layla from './assets/face-layla.webp?url'
import lulu from './assets/face-lulu.webp?url'
import mama from './assets/face-mama.webp?url'
import maya from './assets/face-maya.webp?url'
import sari from './assets/face-sari.webp?url'
import teta from './assets/face-teta.webp?url'
import familySm from './assets/family-sm.webp?url'
import family from './assets/family.webp?url'

const FACES = { sari, maya, amir, lulu, mama, baba, teta, jiddo, layla } as const
const ORDER = ['sari', 'maya', 'amir', 'lulu', 'mama', 'baba', 'teta', 'jiddo', 'layla'] as const

/**
 * The recurring cast as a family photo (owner approved the nine on 30 Nov 2026, docs/film/cast/): one wide
 * picture drawn for the landing page from the approved sheets, and the nine faces with their names in the
 * page's language. The picture drifts a little inside its frame as it crosses the screen.
 */
export function Friends({ t }: { t: LandingDict['friends'] }) {
  return (
    <section aria-labelledby="lp-friends-title" className="lp-friends">
      <div className="lp-wrap">
        <div className="lp-head" data-reveal>
          <h2 id="lp-friends-title" className="lp-h2">{t.title}</h2>
          <p className="lp-lead">{t.lead}</p>
        </div>
      </div>
      <figure className="lp-photo" data-reveal>
        <div className="lp-photo__frame">
          <img data-par="5" src={family} srcSet={`${familySm} 1280w, ${family} 2400w`} sizes="(max-width: 700px) 170vw, min(100vw, 1400px)" alt={t.pictureAlt} width={2400} height={1018} loading="lazy" decoding="async" />
        </div>
      </figure>
      <div className="lp-wrap">
        <ul className="lp-faces">
          {ORDER.map((k, i) => (
            <li key={k} data-reveal style={{ transitionDelay: `${i * 45}ms` }}>
              <img src={FACES[k]} alt="" width={160} height={160} loading="lazy" decoding="async" />
              <bdi>{t.names[k]}</bdi>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
