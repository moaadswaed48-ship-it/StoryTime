import { Navigate, useLocation } from 'react-router'
import { useLang } from '@/i18n/use-dict'
import { privateMeta } from '@/seo/meta'
import { localPath } from '@/seo/paths'

export const meta = () => privateMeta('StoryTime')

/**
 * One Plans page for everyone (panel 9 Dec, finding 11): the old in-app address leads to the public Plans page,
 * keeping its query. Buying is the step behind the grown-up check (checkout), the same on every path.
 */
export default function AppPlans() {
  const { lang } = useLang()
  const { search } = useLocation()
  return <Navigate to={`${localPath(lang, 'plans')}${search}`} replace />
}
