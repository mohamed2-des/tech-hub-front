import { normalizePhone } from '@/lib/phone'
import { toFormData } from '@/lib/formData'
import type { AuthPayload, EmptyData } from '@/types'
import type {
  CheckPhonePayload,
  LoginPayload,
  RegisterPayload,
  TechnicalRegisterPayload,
  UpdateLocationPayload,
  UpdateProfilePayload,
} from '@/types/payloads'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.auth

/**
 * Login flow (OTP by phone):
 *  1. checkPhone(phone) → { exists }. If it exists the backend generates an OTP.
 *  2. login({ phone, otp }) → AuthPayload with `token`.
 *  New users: register(...) → then login with the OTP.
 */
export const authService = {
  checkPhone: (payload: CheckPhonePayload) =>
    post<{ exists: boolean }>(e.checkPhone, { phone: normalizePhone(payload.phone) }),

  login: (payload: LoginPayload) =>
    post<AuthPayload>(e.login, { ...payload, phone: normalizePhone(payload.phone) }),

  register: (payload: RegisterPayload) =>
    post<AuthPayload>(e.register, { ...payload, phone: normalizePhone(payload.phone) }),

  /** Multipart. Account is created inactive and waits for admin approval (no token). */
  technicalRegister: (payload: TechnicalRegisterPayload) =>
    post<EmptyData>(
      e.technicalRegister,
      toFormData({ ...payload, phone: normalizePhone(payload.phone) }),
    ),

  getProfile: () => get<AuthPayload>(e.profile),

  /** Multipart (supports `image`). */
  updateProfile: (payload: UpdateProfilePayload) =>
    post<AuthPayload>(
      e.updateProfile,
      toFormData(payload.phone ? { ...payload, phone: normalizePhone(payload.phone) } : payload),
    ),

  updateLocation: (payload: UpdateLocationPayload) => post<null>(e.updateLocation, payload),

  logout: () => post<EmptyData>(e.logout),

  checkDeleteAccount: () => get<{ can_delete: boolean }>(e.checkDeleteAccount),

  deleteAccount: () => post<EmptyData>(e.deleteAccount),
}
