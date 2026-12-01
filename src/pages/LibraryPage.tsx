import { StoryList } from '@/features/feed/StoryList'
import { BookmarkIcon } from '@/features/article/icons'
import { useLocale } from '@/features/locale/LocaleContext'
import { useInfiniteLibrary, useRemoveFromLibrary } from '@/hooks/api/useEngagementApi'

/** 🔒 My Library: the articles the reader saved, newest saved first. */
export default function LibraryPage() {
  const { t } = useLocale()
  const library = useInfiniteLibrary()
  const remove = useRemoveFromLibrary()

  return (
    <div className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 sm:pt-16">
      <title>{`${t('library.title')} · Tech Hub`}</title>
      <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('library.title')}</h1>
      <p className="mt-3 text-[1.0625rem] text-ink-soft">{t('library.lead')}</p>
      <div className="mt-8 border-t border-rule-strong">
        <StoryList
          query={library}
          empty={t('library.empty')}
          rowAction={(article) => (
            <button
              type="button"
              onClick={() => remove.mutate(article.slug)}
              disabled={remove.isPending && remove.variables === article.slug}
              aria-label={t('library.remove')}
              title={t('library.remove')}
              className="-m-2 shrink-0 cursor-pointer p-2 text-ink transition-colors hover:text-ink-soft disabled:cursor-wait disabled:opacity-50"
            >
              <BookmarkIcon filled className="h-5 w-5" />
            </button>
          )}
        />
      </div>
    </div>
  )
}
