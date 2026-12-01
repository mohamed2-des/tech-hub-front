import { useAuth } from '@/features/auth/AuthContext'
import { useFeedFilters, type FeedTab } from '@/features/feed/useFeedFilters'
import { Feed, type ForYouState } from '@/features/landing/Feed'
import { Hero } from '@/features/landing/Hero'
import { Sidebar } from '@/features/landing/Sidebar'
import { useArticleCategories, useFeaturedArticles, useInfiniteArticles, useInfiniteForYou } from '@/hooks/api/useWebApi'

const PICKS_LIMIT = 3

export default function LandingPage() {
  const { feed, category, lang, setFilters } = useFeedFilters()
  const { user, isAuthenticated, isLoading } = useAuth()

  const hasInterests = (user?.interests.length ?? 0) > 0
  const forYouState: ForYouState = !isAuthenticated ? 'guest' : hasInterests ? 'ready' : 'no-interests'
  // Readers who follow sections open on For you; everyone else on All
  const defaultTab: FeedTab = hasInterests ? 'for-you' : 'all'
  // A category always means All; with no explicit tab, wait for the profile so the tab does not flash
  const active: FeedTab | null = category ? 'all' : (feed ?? (isLoading ? null : defaultTab))

  const params = { lang: lang ?? undefined }
  const allFeed = useInfiniteArticles({ ...params, category: category ?? undefined }, active === 'all')
  const forYouFeed = useInfiniteForYou(params, active === 'for-you' && forYouState === 'ready')
  const topics = useArticleCategories().data ?? []
  const picks = (useFeaturedArticles().data ?? []).slice(0, PICKS_LIMIT)

  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-16 px-5 pb-20 sm:px-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="mx-auto w-full max-w-[42.5rem]">
          <Feed
            active={active}
            defaultTab={defaultTab}
            category={category}
            lang={lang}
            topics={topics}
            allQuery={allFeed}
            forYouQuery={forYouFeed}
            forYouState={forYouState}
            onFilter={setFilters}
          />
        </div>
        <div className="lg:sticky lg:top-[4.5rem] lg:self-start">
          <Sidebar picks={picks} topics={topics} category={category} onCategory={(slug) => setFilters({ category: slug, feed: null })} />
        </div>
      </div>
    </>
  )
}
