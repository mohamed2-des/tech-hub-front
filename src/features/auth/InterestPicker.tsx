import { useLocale } from '@/features/locale/LocaleContext'
import type { ArticleCategory } from '@/types/models'

interface InterestPickerProps {
  categories: ArticleCategory[]
  selected: number[]
  onChange: (ids: number[]) => void
  disabled?: boolean
}

/** Section pills that toggle on and off: grey when off, black when followed (same look as the topic pills). */
export function InterestPicker({ categories, selected, onChange, disabled }: InterestPickerProps) {
  const { t } = useLocale()

  if (categories.length === 0) return <p className="text-ink-soft">{t('interests.empty')}</p>

  function toggle(id: number) {
    onChange(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])
  }

  return (
    <ul role="group" aria-label={t('account.interests')} className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const on = selected.includes(category.id)
        return (
          <li key={category.id}>
            <button
              type="button"
              aria-pressed={on}
              disabled={disabled}
              onClick={() => toggle(category.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors duration-200 disabled:cursor-wait ${
                on ? 'bg-button text-cream' : 'bg-pill text-ink hover:bg-rule-strong'
              }`}
            >
              {on && <CheckIcon />}
              {category.name}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
