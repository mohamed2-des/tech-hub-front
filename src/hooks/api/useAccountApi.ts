import { useMutation, useQueryClient } from '@tanstack/react-query'
import { settingsService } from '@/api/services/account.service'
import { applyLocale, langToLocale } from '@/lib/locale'
import type { UpdateLanguagePayload } from '@/types'

/** Saves the language on the server and switches the UI locale. */
export function useUpdateLanguage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateLanguagePayload) => settingsService.updateLanguage(payload),
    onSuccess: (_res, payload) => {
      applyLocale(langToLocale(payload.language))
      // Every localized response is now stale
      queryClient.invalidateQueries()
    },
  })
}
