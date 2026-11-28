/**
 * Mirror of backend App\Core\Helpers\PhoneHelper (Saudi mobiles only).
 *
 * The backend stores phones as `5XXXXXXXX`. `check-phone` normalizes on the server,
 * but `login` / `register` validate the raw value against the DB, so always send
 * the normalized form.
 */
const SAUDI_MOBILE_REGEX = /^(5\d{8}|05\d{8}|9665\d{8}|96605\d{8})$/

export const digitsOnly = (phone: string) => phone.trim().replace(/\D+/g, '')

export function isValidSaudiMobile(phone: string): boolean {
  return SAUDI_MOBILE_REGEX.test(digitsOnly(phone))
}

/** "+966 05 1234 5678" → "512345678" */
export function normalizePhone(phone: string): string {
  let value = digitsOnly(phone)
  if (value.startsWith('966')) value = value.slice(3)
  return value.replace(/^0+/, '')
}

/** "512345678" → "0512345678" */
export const formatPhoneForDisplay = (phone: string) => `0${normalizePhone(phone)}`
