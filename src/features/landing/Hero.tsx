import { useLocale } from '@/features/locale/LocaleContext'

/** Logged-out welcome: one big serif line, the tagline, one black pill into the feed. */
export function Hero() {
  const { t } = useLocale()
  return (
    <section aria-labelledby="hero-title" className="border-b border-ink bg-[#f7f4ed]">
      <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-10 sm:py-24">
        <h1
          id="hero-title"
          className="max-w-[14ch] text-balance font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.15] tracking-[-0.02em]"
        >
          {t('hero.title')}
        </h1>
        <p className="mt-6 max-w-[40ch] text-[1.25rem] leading-relaxed text-ink sm:text-[1.4rem]">{t('tagline')}</p>
        <a
          href="#feed"
          className="mt-10 inline-flex rounded-full bg-button px-8 py-3 text-lg text-white transition-colors duration-200 hover:bg-black"
        >
          {t('hero.cta')}
        </a>
      </div>
    </section>
  )
}
