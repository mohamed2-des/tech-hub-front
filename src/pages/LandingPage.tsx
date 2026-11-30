import { useFeedFilters } from '@/features/feed/useFeedFilters'
import { Feed } from '@/features/landing/Feed'
import { Hero } from '@/features/landing/Hero'
import { Sidebar } from '@/features/landing/Sidebar'
import { useArticleCategories, useFeaturedArticles, useInfiniteArticles } from '@/hooks/api/useWebApi'

const PICKS_LIMIT = 3

export default function LandingPage() {
  const { category, lang, setFilters } = useFeedFilters()
  const feed = useInfiniteArticles({ category: category ?? undefined, lang: lang ?? undefined })
  const topics = useArticleCategories().data ?? []
  const picks = (useFeaturedArticles().data ?? []).slice(0, PICKS_LIMIT)

  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-16 px-5 pb-20 sm:px-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="mx-auto w-full max-w-[42.5rem]">
          <Feed query={feed} topics={topics} filters={{ category, lang }} onFilter={setFilters} />
        </div>
        <div className="lg:sticky lg:top-[4.5rem] lg:self-start">
          <Sidebar picks={picks} topics={topics} category={category} onCategory={(slug) => setFilters({ category: slug })} />
        </div>
      </div>
    </>
  )
}
