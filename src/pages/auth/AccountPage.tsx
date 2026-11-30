import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { useAuth } from '@/features/auth/AuthContext'
import { InterestPicker } from '@/features/auth/InterestPicker'
import { ReaderAvatar } from '@/features/auth/ReaderAvatar'
import { FormMessage, PasswordField, TextField } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useDeleteAccount, useUpdateInterests, useUpdateProfile } from '@/hooks/api/useAccountApi'
import { useArticleCategories } from '@/hooks/api/useWebApi'
import { langToLocale } from '@/lib/locale'
import { LangValue } from '@/types/enums'
import type { User } from '@/types/models'

/** Matches User::AVATAR_MAX_KB on the backend, checked here before uploading. */
const AVATAR_MAX_BYTES = 2 * 1024 * 1024

export default function AccountPage() {
  const { t } = useLocale()
  const { user } = useAuth()
  if (!user) return null

  return (
    <div className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 sm:pt-16">
      <title>{`${t('account.pageTitle')} · Tech Hub`}</title>
      <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('account.pageTitle')}</h1>
      <ProfileSection user={user} />
      <LanguageSection user={user} />
      <InterestsSection user={user} />
      <DeleteSection user={user} />
    </div>
  )
}

function Section({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="mt-12 border-t border-rule-strong pt-10">
      <h2 className="text-[1.25rem] font-bold">{title}</h2>
      {lead && <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{lead}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

const PRIMARY = 'inline-flex h-11 cursor-pointer items-center rounded-full bg-button px-6 text-[0.95rem] text-white transition-colors duration-200 hover:bg-black disabled:cursor-wait disabled:opacity-80'
const SECONDARY = 'inline-flex h-10 cursor-pointer items-center rounded-full border border-ink px-5 text-sm transition-colors duration-200 hover:bg-wash disabled:cursor-wait disabled:opacity-70'

function ProfileSection({ user }: { user: User }) {
  const { t } = useLocale()
  const nameSave = useUpdateProfile()
  const avatarSave = useUpdateProfile()
  const fileInput = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(user.name ?? '')
  const [avatarError, setAvatarError] = useState<string | null>(null)

  function onPickAvatar(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > AVATAR_MAX_BYTES) {
      setAvatarError(t('account.avatarTooBig'))
      return
    }
    setAvatarError(null)
    avatarSave.mutate({ avatar: file })
  }

  function onSaveName(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    nameSave.mutate({ name: name.trim() })
  }

  const avatarProblem = avatarError ?? (avatarSave.isError ? getErrorMessage(avatarSave.error) : null)

  return (
    <Section title={t('account.profile')}>
      <div className="flex flex-wrap items-center gap-5">
        <ReaderAvatar user={user} size="lg" />
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => fileInput.current?.click()} disabled={avatarSave.isPending} className={SECONDARY}>
              {avatarSave.isPending ? t('account.saving') : t('account.avatarChange')}
            </button>
            {user.avatar && (
              <button
                type="button"
                onClick={() => avatarSave.mutate({ remove_avatar: true })}
                disabled={avatarSave.isPending}
                className="inline-flex h-10 cursor-pointer items-center px-3 text-sm text-ink-soft underline hover:text-ink disabled:cursor-wait"
              >
                {t('account.avatarRemove')}
              </button>
            )}
          </div>
          <p className={`text-[0.8125rem] ${avatarProblem ? 'text-[#a33a3a]' : 'text-ink-soft'}`} role={avatarProblem ? 'alert' : undefined}>
            {avatarProblem ?? t('account.avatarHint')}
          </p>
          <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" onChange={onPickAvatar} className="hidden" aria-label={t('account.avatarChange')} />
        </div>
      </div>

      <form onSubmit={onSaveName} noValidate className="mt-8 flex flex-col gap-5">
        <TextField
          label={t('auth.name')}
          autoComplete="name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!name.trim() ? t('auth.required') : null}
          disabled={nameSave.isPending}
        />
        <div>
          <p className="text-[0.875rem] font-medium">{t('auth.email')}</p>
          <p className="mt-2 flex flex-wrap items-center gap-3 text-[0.95rem]">
            <bdi dir="ltr">{user.email}</bdi>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.75rem] ${user.email_verified ? 'bg-[#e6f2e5] text-accent-deep' : 'bg-pill text-ink-soft'}`}>
              {user.email_verified ? t('account.verified') : t('account.unverified')}
            </span>
          </p>
        </div>
        {nameSave.isError && <FormMessage tone="alert">{getErrorMessage(nameSave.error)}</FormMessage>}
        <div className="flex items-center gap-4">
          <button type="submit" disabled={nameSave.isPending || !name.trim() || name.trim() === user.name} className={PRIMARY}>
            {nameSave.isPending ? t('account.saving') : t('account.save')}
          </button>
          {nameSave.isSuccess && (
            <p role="status" className="text-[0.875rem] text-accent-deep">
              {t('account.saved')}
            </p>
          )}
        </div>
      </form>
    </Section>
  )
}

function LanguageSection({ user }: { user: User }) {
  const { t, setLocale } = useLocale()
  const save = useUpdateProfile()
  const options = [
    { value: LangValue.AR, label: 'العربية', lang: 'ar' },
    { value: LangValue.EN, label: 'English', lang: 'en' },
  ] as const

  function choose(lang: LangValue) {
    if (lang === user.lang) return
    // The site switches at once; the choice is saved for emails and future sign-ins
    setLocale(langToLocale(lang))
    save.mutate({ lang })
  }

  return (
    <Section title={t('account.language')}>
      <div role="radiogroup" aria-label={t('account.language')} className="inline-flex gap-1 rounded-full bg-pill p-1">
        {options.map((option) => {
          const active = user.lang === option.value
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              lang={option.lang}
              disabled={save.isPending}
              onClick={() => choose(option.value)}
              className={`cursor-pointer rounded-full px-5 py-2 text-[0.9375rem] transition-colors duration-200 disabled:cursor-wait ${active ? 'bg-paper text-ink' : 'text-ink-soft hover:text-ink'}`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
      {save.isError && (
        <div className="mt-4">
          <FormMessage tone="alert">{getErrorMessage(save.error)}</FormMessage>
        </div>
      )}
    </Section>
  )
}

function InterestsSection({ user }: { user: User }) {
  const { t } = useLocale()
  const categories = useArticleCategories()
  const save = useUpdateInterests()
  const [selected, setSelected] = useState<number[]>(() => user.interests.map((c) => c.id))
  const saved = user.interests.map((c) => c.id)
  const changed = selected.length !== saved.length || selected.some((id) => !saved.includes(id))

  return (
    <Section title={t('account.interests')} lead={t('account.interestsLead')}>
      {categories.isPending ? (
        <p role="status" className="text-ink-soft">
          {t('feed.loading')}
        </p>
      ) : (
        <InterestPicker categories={categories.data ?? []} selected={selected} onChange={setSelected} disabled={save.isPending} />
      )}
      {save.isError && (
        <div className="mt-5">
          <FormMessage tone="alert">{getErrorMessage(save.error)}</FormMessage>
        </div>
      )}
      <div className="mt-6 flex items-center gap-4">
        <button type="button" disabled={save.isPending || !changed} onClick={() => save.mutate({ interests: selected })} className={PRIMARY}>
          {save.isPending ? t('account.saving') : t('account.interestsSave')}
        </button>
        {save.isSuccess && !changed && (
          <p role="status" className="text-[0.875rem] text-accent-deep">
            {t('account.saved')}
          </p>
        )}
      </div>
    </Section>
  )
}

function DeleteSection({ user }: { user: User }) {
  const { t } = useLocale()
  const navigate = useNavigate()
  const remove = useDeleteAccount()
  const [open, setOpen] = useState(false)
  const [proof, setProof] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!proof.trim()) return
    remove.mutate(user.has_password ? { password: proof } : { confirm_email: proof }, { onSuccess: () => navigate('/', { replace: true }) })
  }

  return (
    <Section title={t('account.delete')} lead={t('account.deleteBody')}>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 cursor-pointer items-center rounded-full border border-[#a33a3a] px-5 text-sm text-[#8f2f2f] transition-colors duration-200 hover:bg-[#fbeceb]"
        >
          {t('account.deleteCta')}
        </button>
      ) : (
        <form onSubmit={onSubmit} noValidate className="flex max-w-[26rem] flex-col gap-5">
          {user.has_password ? (
            <PasswordField label={t('account.deleteConfirmPassword')} autoComplete="current-password" value={proof} onChange={(e) => setProof(e.target.value)} disabled={remove.isPending} autoFocus />
          ) : (
            <TextField label={t('account.deleteConfirmEmail')} type="email" autoComplete="off" value={proof} onChange={(e) => setProof(e.target.value)} disabled={remove.isPending} autoFocus />
          )}
          {remove.isError && <FormMessage tone="alert">{getErrorMessage(remove.error)}</FormMessage>}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={remove.isPending || !proof.trim()}
              className="inline-flex h-11 cursor-pointer items-center rounded-full bg-[#a33a3a] px-6 text-[0.95rem] text-white transition-colors duration-200 hover:bg-[#8f2f2f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {remove.isPending ? t('account.deleting') : t('account.deleteSubmit')}
            </button>
            <button type="button" onClick={() => { setOpen(false); setProof('') }} className="cursor-pointer px-3 text-[0.9375rem] text-ink-soft underline hover:text-ink">
              {t('cancel')}
            </button>
          </div>
        </form>
      )}
    </Section>
  )
}
