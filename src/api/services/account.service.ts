import type { EmptyData, UpdateLanguagePayload } from '@/types'
import { post } from '../client'
import { endpoints } from '../endpoints'

/** 🔒 User settings */
export const settingsService = {
  updateLanguage: (payload: UpdateLanguagePayload) =>
    post<EmptyData>(endpoints.settings.updateLanguage, { language: String(payload.language) }),
}
