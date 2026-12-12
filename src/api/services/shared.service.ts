import type { ContactUsPayload, EmptyData, Faq } from '@/types'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

/** FAQs and the contact form — no auth needed. FAQs come in the request locale. */
export const staticService = {
  getFaqs: () => get<Faq[]>(endpoints.static.faqs),
  contactUs: (payload: ContactUsPayload) => post<EmptyData>(endpoints.static.contactUs, payload),
}
