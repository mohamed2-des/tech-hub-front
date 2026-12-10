import { useCallback, useId, useRef, useState } from 'react'
import { useLocale } from '@/features/locale/LocaleContext'
import { useDismiss } from '@/features/ui/useDismiss'
import { ShareIcon } from './icons'

/**
 * The link people share is /s/{slug}: the API's Open Graph page (title, summary, cover for
 * link previews) that sends readers on to the article. The dev server proxies /s to the API.
 */
function shareUrl(slug: string) {
  return `${window.location.origin}/s/${encodeURIComponent(slug)}`
}

/** On phones with a share sheet it opens the system sheet; elsewhere a small menu of networks. */
export function ShareMenu({ slug, title, className = 'text-ink-soft hover:text-ink' }: { slug: string; title: string; className?: string }) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const close = useCallback(() => setOpen(false), [])
  useDismiss(root, open, close)

  const url = shareUrl(slug)
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const networks = [
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
  ]

  async function onShare() {
    // Touch devices get the system share sheet (WhatsApp, Slack, mail… whatever is installed)
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title, url })
      } catch {
        // The reader closed the sheet
      }
      return
    }
    setOpen((v) => !v)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt(t('share.copy'), url)
    }
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={onShare}
        aria-label={t('share.label')}
        aria-expanded={open}
        aria-controls={menuId}
        title={t('share.label')}
        className={`-m-2 flex cursor-pointer p-2 transition-colors duration-200 ${className}`}
      >
        <ShareIcon className="h-[1.15rem] w-[1.15rem]" />
      </button>
      {open && (
        <div id={menuId} className="absolute end-0 top-[calc(100%+0.5rem)] z-30 w-52 rounded-[10px] border border-rule-strong bg-paper py-2 text-[0.9375rem] text-ink shadow-lift">
          <button type="button" onClick={copy} className="block w-full cursor-pointer px-4 py-2.5 text-start transition-colors hover:bg-wash">
            <span role="status">{copied ? t('share.copied') : t('share.copy')}</span>
          </button>
          {networks.map((network) => (
            <a
              key={network.name}
              href={network.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              lang="en"
              className="block px-4 py-2.5 transition-colors hover:bg-wash"
            >
              {network.name}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
