import { LangFilter } from '@/features/feed/LangFilter'
import { StoryList } from '@/features/feed/StoryList'
import { useFeedFilters } from '@/features/feed/useFeedFilters'
import { useLocale } from '@/features/locale/LocaleContext'
import { useArticleCategories, useInfiniteArticles, useInfiniteForYou } from '@/hooks/api/useWebApi'
import { ArticleSource } from '@/types/enums'
import { ForYouInvitation, type ForYouState } from './sections'

/**
 * One list of articles as a card grid: its title, the language control, then "show more".
 * Which list comes from the URL: a section, For you, or every article. `asPage` makes the
 * title the page's own heading (a list opened by itself, not at the foot of the front page).
 */
export function Feed({ forYouState, asPage = false }: { forYouState: ForYouState; asPage?: boolean }) {
  const { t } = useLocale()
  const { feed, category, lang, setFilters } = useFeedFilters()
  const forYou = feed === 'for-you' && !category

  const params = { lang: lang ?? undefined }
  const all = useInfiniteArticles({ ...params, category: category ?? undefined }, !forYou)
  const mine = useInfiniteForYou(params, forYou && forYouState === 'ready')
  const section = useArticleCategories().data?.find((c) => c.slug === category)

  const title = category ? (section?.name ?? '') : forYou ? t('forYou.title') : t('latest.title')
  const showsImported = category !== null && (all.data?.pages.some((page) => page.items.some((a) => a.source.id === ArticleSource.RSS)) ?? false)
  const Heading = asPage ? 'h1' : 'h2'

  return (
    <section id="latest" aria-labelledby="latest-title" className="min-w-0 scroll-mt-24">
      {asPage && title && <title>{`${title} · Tech Hub`}</title>}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule-strong pb-4">
        <Heading id="latest-title" className={`font-bold leading-tight ${asPage ? 'min-h-[1.25em] text-[clamp(1.85rem,4vw,2.75rem)]' : 'text-[clamp(1.35rem,2.4vw,1.75rem)]'}`}>
          {title}
        </Heading>
        <LangFilter value={lang} onChange={(next) => setFilters({ lang: next })} />
      </div>

      {showsImported && <p className="mt-5 text-sm leading-relaxed text-ink-soft">{t('wire.note')}</p>}

      <div className="mt-6">
        {!forYou ? <StoryList query={all} empty={t('feed.empty')} /> : forYouState === 'ready' ? <StoryList query={mine} empty={t('forYou.empty')} /> : <ForYouInvitation state={forYouState} />}
      </div>
    </section>
  )
}
