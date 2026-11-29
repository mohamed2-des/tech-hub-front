import { useState } from 'react'
import { useLocale } from '@/features/locale/LocaleContext'
import { WithBrand } from './parts'

/** One quiet hairline row, as on Medium. */
export function SiteFooter() {
  const { t } = useLocale()
  const [year] = useState(() => new Date().getFullYear())
  return (
    <footer className="border-t border-rule-strong">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-2 px-5 py-6 text-[0.8125rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p>
          <WithBrand text={t('rights')} /> <bdi className="tabular">© {year}</bdi>
        </p>
        <p>{t('tagline')}</p>
      </div>
    </footer>
  )
}
