import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { useAuth } from '@/features/auth/AuthContext'
import { InterestPicker } from '@/features/auth/InterestPicker'
import { AuthShell, FormMessage } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useUpdateInterests } from '@/hooks/api/useAccountApi'
import { useArticleCategories } from '@/hooks/api/useWebApi'

/** Right after sign-up: pick the sections to follow, or skip. */
export default function WelcomeInterestsPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const { user } = useAuth()
  const categories = useArticleCategories()
  const save = useUpdateInterests()
  const [selected, setSelected] = useState<number[]>(() => user?.interests.map((c) => c.id) ?? [])

  return (
    <AuthShell title={t('interests.title')} lead={t('interests.lead')}>
      <title>{`${t('interests.title')} · Tech Hub`}</title>
      {categories.isPending ? (
        <p role="status" className="text-ink-soft">
          {t('feed.loading')}
        </p>
      ) : (
        <InterestPicker categories={categories.data ?? []} selected={selected} onChange={setSelected} disabled={save.isPending} />
      )}

      {save.isError && (
        <div className="mt-6">
          <FormMessage tone="alert">{getErrorMessage(save.error)}</FormMessage>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={save.isPending}
          onClick={() => save.mutate({ interests: selected }, { onSuccess: () => navigate('/', { replace: true }) })}
          className="inline-flex h-11 cursor-pointer items-center rounded-full bg-button px-6 text-[0.95rem] text-paper transition-colors duration-200 hover:bg-button-deep disabled:cursor-wait disabled:opacity-80"
        >
          {save.isPending ? t('interests.saving') : t('interests.save')}
        </button>
        <button type="button" onClick={() => navigate('/', { replace: true })} className="cursor-pointer text-[0.9375rem] text-ink-soft underline hover:text-ink">
          {t('interests.skip')}
        </button>
      </div>
    </AuthShell>
  )
}
