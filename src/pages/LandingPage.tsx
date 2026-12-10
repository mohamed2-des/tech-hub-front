import { useAuth } from '@/features/auth/AuthContext'
import { useFeedFilters } from '@/features/feed/useFeedFilters'
import { arrangeFrontPage } from '@/features/landing/arrange'
import { Feed } from '@/features/landing/Feed'
import { NewsletterBox } from '@/features/landing/NewsletterBox'
import { DontMiss, ForYouSection, LeadBlock, MostEngaged, TopStrip, TrackSections, type ForYouState } from '@/features/landing/sections'
import { useArticleCategories, useArticles, useFeaturedArticles } from '@/hooks/api/useWebApi'

/** How many of the newest articles the top of the page is arranged from */
const FRONT_PAGE_POOL = 30

/** `/` is the front page; `/?category=…` and `/?feed=…` open one list by itself. */
export default function LandingPage() {
  const { feed, category } = useFeedFilters()
  const { user, isAuthenticated, isLoading } = useAuth()
  const hasInterests = (user?.interests.length ?? 0) > 0
  const forYouState: ForYouState = !isAuthenticated ? 'guest' : hasInterests ? 'ready' : 'no-interests'

  if (category || feed) {
    return (
      <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-10 sm:px-10 sm:pt-12">
        {/* For you waits for the profile, so it does not flash "pick your sections" */}
        {!(feed === 'for-you' && !category && isLoading) && <Feed forYouState={forYouState} asPage />}
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-[80rem] flex-col gap-14 px-5 pb-20 pt-6 sm:gap-16 sm:px-10">
      <FrontPageTop />
      {!isLoading && <ForYouSection state={forYouState} />}
      <AllSections />
      <Feed forYouState={forYouState} />
      <NewsletterBox />
    </div>
  )
}

/** The strip, the lead with the newest headlines, then «Don't miss» beside the most engaged. */
function FrontPageTop() {
  const featured = useFeaturedArticles()
  const newest = useArticles({ per_page: FRONT_PAGE_POOL })
  // Arrange once both are in, so the lead does not swap when the editors' pick arrives
  const loading = featured.isLoading || newest.isLoading
  const front = arrangeFrontPage(loading ? [] : (featured.data ?? []), loading ? [] : (newest.data?.items ?? []))

  // Failed or offline: the full list further down explains it and offers a retry
  if (!loading && !front.lead) return null

  return (
    <>
      <div className="flex flex-col gap-5">
        <TopStrip articles={front.strip} />
        <LeadBlock lead={front.lead} latest={front.latest} />
      </div>
      {front.dontMiss.length > 0 && (
        <div className="grid gap-x-6 gap-y-14 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <DontMiss articles={front.dontMiss} />
          <MostEngaged />
        </div>
      )}
    </>
  )
}

function AllSections() {
  const tracks = useArticleCategories().data ?? []
  return <TrackSections tracks={tracks} />
}
