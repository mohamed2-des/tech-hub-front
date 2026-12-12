import type { User } from '@/types/models'

const SIZES = { sm: 'h-8 w-8 text-[0.8125rem]', lg: 'h-20 w-20 text-[1.75rem]' } as const

/** The reader's picture, or their initial on an ink circle (the same monogram style as story avatars). */
export function ReaderAvatar({ user, size = 'sm' }: { user: Pick<User, 'name' | 'email' | 'avatar'>; size?: keyof typeof SIZES }) {
  if (user.avatar) {
    return <img src={user.avatar} alt="" className={`${SIZES[size]} shrink-0 rounded-full object-cover`} />
  }
  const initial = (user.name || user.email).trim().charAt(0).toUpperCase()
  return (
    <span aria-hidden="true" className={`${SIZES[size]} inline-flex shrink-0 select-none items-center justify-center rounded-full bg-button font-medium text-cream`}>
      {initial}
    </span>
  )
}
