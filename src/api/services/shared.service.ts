import type { ContactUsPayload, EmptyData, Faq, SocialLinks, StaticContent } from '@/types'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

/** Static pages & support — no auth needed. Content comes in the request locale. */
export const staticService = {
  getPrivacy: () => get<StaticContent>(endpoints.static.privacy),
  getTerms: () => get<StaticContent>(endpoints.static.terms),
  getAboutUs: () => get<StaticContent>(endpoints.static.aboutUs),
  getSocialLinks: () => get<SocialLinks>(endpoints.static.socialLinks),
  getFaqs: () => get<Faq[]>(endpoints.static.faqs),
  contactUs: (payload: ContactUsPayload) => post<EmptyData>(endpoints.static.contactUs, payload),
}
