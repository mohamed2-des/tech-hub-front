import { useEffect, useId, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import { useLogout } from '@/hooks/api/useAuthApi'
import type { User } from '@/types/models'
import { ReaderAvatar } from './ReaderAvatar'

/** The signed-in reader's avatar button and its small menu: account, sign out. */
export function UserMenu({ user }: { user: User }) {
  const { t, dir } = useLocale()
  const navigate = useNavigate()
  const logout = useLogout()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const root = useRef<HTMLDivElement>(null)

  // Close on outside click and on Escape
  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={t('menu.label')}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="flex cursor-pointer rounded-full transition-opacity hover:opacity-85"
      >
        <ReaderAvatar user={user} />
      </button>

      {open && (
        // The header row is fixed left-to-right (avatar on the right, so the menu is pinned right); its text reads in the page's language
        <div id={menuId} dir={dir} className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-60 rounded-[10px] border border-rule-strong bg-paper py-2 text-[0.9375rem]">
          <div className="border-b border-rule px-4 pb-3 pt-1">
            <p className="truncate font-medium">{user.name}</p>
            <p className="truncate text-[0.8125rem] text-ink-soft" dir="ltr">
              {user.email}
            </p>
          </div>
          <Link to="/library" onClick={() => setOpen(false)} className="block px-4 py-2.5 transition-colors hover:bg-wash">
            {t('menu.library')}
          </Link>
          <Link to="/account" onClick={() => setOpen(false)} className="block px-4 py-2.5 transition-colors hover:bg-wash">
            {t('menu.account')}
          </Link>
          <button
            type="button"
            disabled={logout.isPending}
            onClick={() =>
              logout.mutate(undefined, {
                onSettled: () => {
                  setOpen(false)
                  navigate('/')
                },
              })
            }
            className="block w-full cursor-pointer px-4 py-2.5 text-start transition-colors hover:bg-wash disabled:cursor-wait"
          >
            {t('menu.signOut')}
          </button>
        </div>
      )}
    </div>
  )
}
