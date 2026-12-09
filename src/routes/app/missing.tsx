import { privateMeta } from '@/seo/meta'
import { NotFoundContent } from '@/ui/NotFound'

export const meta = () => privateMeta('StoryTime')

/** An app address that is not a page: the not-found message in the app's own frame and language (panel 9 Dec, 4). */
export default function Screen() {
  return <NotFoundContent />
}
