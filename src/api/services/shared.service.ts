import type {
  CancelReason,
  Category,
  City,
  ContactUsPayload,
  EmptyData,
  Faq,
  PaymentMethodOption,
  StaticContent,
} from '@/types'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

/** Public lookup data — no auth needed. */
export const sharedService = {
  getCities: () => get<City[]>(endpoints.shared.cities),
  getCancelReasons: () => get<CancelReason[]>(endpoints.shared.cancelReasons),
  getPaymentMethods: () => get<PaymentMethodOption[]>(endpoints.shared.paymentMethods),
  /** ⚠️ Not implemented on the backend yet. */
  getCategories: () => get<Category[]>(endpoints.shared.categories),
  /** ⚠️ Not implemented on the backend yet. */
  getSubCategories: (categoryId: number) =>
    get<Category[]>(endpoints.shared.subCategories(categoryId)),
}

/** Static pages & support — no auth needed. Content comes in the request locale. */
export const staticService = {
  getPrivacy: () => get<StaticContent>(endpoints.static.privacy),
  getTerms: () => get<StaticContent>(endpoints.static.terms),
  getAboutUs: () => get<StaticContent>(endpoints.static.aboutUs),
  getFaqs: () => get<Faq[]>(endpoints.static.faqs),
  contactUs: (payload: ContactUsPayload) => post<EmptyData>(endpoints.static.contactUs, payload),
}
