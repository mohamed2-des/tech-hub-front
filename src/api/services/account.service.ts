import { toFormData } from '@/lib/formData'
import type { DeleteAccountPayload, EmptyData, UpdateInterestsPayload, UpdateProfilePayload, User } from '@/types'
import { del, post, put } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.web.account

/** 🔒 The signed-in reader's own account (app/Domain/Web/Account). */
export const accountService = {
  /** Multipart so an avatar can ride along; booleans become 1/0. */
  updateProfile: (payload: UpdateProfilePayload) => post<User>(e.profile, toFormData(payload)),
  updateInterests: (payload: UpdateInterestsPayload) => put<User>(e.interests, payload),
  delete: (payload: DeleteAccountPayload) => del<EmptyData>(e.delete, { data: payload }),
}
