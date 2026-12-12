import { Link } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { FormMessage } from '@/features/auth/ui'
import { WithBrand } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'
import { useFaqs } from '@/hooks/api/useSharedApi'

/** The questions the team writes in the dashboard (FAQs), each opening in place, then a way to write to us. */
export default function FaqPage() {
  const { t } = useLocale()
  const faqs = useFaqs()
  const items = faqs.data ?? []

  return (
    <div className="mx-auto max-w-[48rem] px-5 pb-24 pt-10 sm:px-10 sm:pt-14">
      <h1 className="text-center text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('faq.title')}</h1>
      <p className="mt-3 text-center text-[1.0625rem] text-ink-soft">{t('faq.lead')}</p>

      <div className="mt-9">
        {faqs.isPending ? (
          faqs.fetchStatus === 'paused' ? (
            <p className="text-center text-ink-soft">{t('faq.offline')}</p>
          ) : (
            <div role="status" aria-label={t('feed.loading')} className="rounded-[14px] border border-rule-strong bg-paper">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="border-b border-rule px-5 py-5 last:border-0 sm:px-7">
                  <span className="block h-4 w-2/3 rounded-full bg-rule motion-safe:animate-pulse" />
                </div>
              ))}
            </div>
          )
        ) : faqs.isError ? (
          <FormMessage tone="alert">{getErrorMessage(faqs.error)}</FormMessage>
        ) : items.length === 0 ? (
          <p className="text-center text-ink-soft">{t('faq.empty')}</p>
        ) : (
          <div className="rounded-[14px] border border-rule-strong bg-paper">
            {items.map((faq) => (
              <details key={faq.id} className="faq group border-b border-rule last:border-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-start text-[1.0625rem] font-bold leading-relaxed transition-colors hover:text-accent sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span dir="auto">{faq.question}</span>
                  <PlusIcon />
                </summary>
                <p dir="auto" className="whitespace-pre-line px-5 pb-6 text-[1rem] leading-[1.9] text-ink-soft sm:px-7">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 rounded-[14px] bg-wash px-6 py-8 text-center">
        <h2 className="text-[1.25rem] font-bold">{t('faq.more')}</h2>
        <p className="text-ink-soft">
          <WithBrand text={t('faq.moreLead')} />
        </p>
        <Link to="/contact" className="rounded-full bg-button px-5 py-2.5 font-medium text-cream transition-colors duration-200 hover:bg-button-deep">
          {t('contact.title')}
        </Link>
      </div>
    </div>
  )
}

/** A plus that turns into a cross while its answer is open. */
function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-ink-soft transition-transform duration-300 ease-(--ease-out-expo) group-open:rotate-45 group-open:text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
