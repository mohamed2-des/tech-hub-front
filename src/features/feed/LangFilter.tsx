import { useLocale } from '@/features/locale/LocaleContext'
import { LangValue } from '@/types/enums'

interface LangFilterProps {
  value: LangValue | null
  onChange: (value: LangValue | null) => void
}

/** All · العربية · English — language names are set in their own language, as readers look for them. */
export function LangFilter({ value, onChange }: LangFilterProps) {
  const { t } = useLocale()
  const options: { value: LangValue | null; label: string; lang?: 'ar' | 'en' }[] = [
    { value: null, label: t('filter.langAll') },
    { value: LangValue.AR, label: 'العربية', lang: 'ar' },
    { value: LangValue.EN, label: 'English', lang: 'en' },
  ]

  return (
    <div role="group" aria-label={t('filter.lang')} className="flex shrink-0 items-center gap-1 rounded-full bg-pill p-1 text-[0.8125rem]">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value ?? 'all'}
            type="button"
            lang={option.lang}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-200 ${
              active ? 'bg-paper text-ink' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
