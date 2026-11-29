import { Link } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'

export default function NotFoundPage() {
  const { t } = useLocale()
  return (
    <section className="mx-auto max-w-[42.5rem] px-5 py-24">
      <h1 className="font-serif text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight">{t('notFound.title')}</h1>
      <p className="mt-4 text-[1.1rem] leading-relaxed text-ink-soft">{t('notFound.body')}</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-button px-6 py-2.5 text-white transition-colors duration-200 hover:bg-black">
        {t('backHome')}
      </Link>
    </section>
  )
}
