import { useMutation, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { sharedService, staticService } from '@/api/services/shared.service'
import type { ContactUsPayload } from '@/types'

/** Lookup data rarely changes — cache it for a long time. */
const LOOKUP_STALE_TIME = 60 * 60_000

export const useCities = () =>
  useQuery({
    queryKey: queryKeys.shared.cities,
    queryFn: async () => (await sharedService.getCities()).data,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useCancelReasons = () =>
  useQuery({
    queryKey: queryKeys.shared.cancelReasons,
    queryFn: async () => (await sharedService.getCancelReasons()).data,
    staleTime: LOOKUP_STALE_TIME,
  })

export const usePaymentMethods = () =>
  useQuery({
    queryKey: queryKeys.shared.paymentMethods,
    queryFn: async () => (await sharedService.getPaymentMethods()).data,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useCategories = () =>
  useQuery({
    queryKey: queryKeys.shared.categories,
    queryFn: async () => (await sharedService.getCategories()).data,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useSubCategories = (categoryId: number | null | undefined) =>
  useQuery({
    queryKey: queryKeys.shared.subCategories(categoryId ?? 0),
    queryFn: async () => (await sharedService.getSubCategories(categoryId!)).data,
    enabled: !!categoryId,
    staleTime: LOOKUP_STALE_TIME,
  })

/* ----------------------------- Static ----------------------------- */

export const usePrivacy = () =>
  useQuery({
    queryKey: queryKeys.static.privacy,
    queryFn: async () => (await staticService.getPrivacy()).data.content,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useTerms = () =>
  useQuery({
    queryKey: queryKeys.static.terms,
    queryFn: async () => (await staticService.getTerms()).data.content,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useAboutUs = () =>
  useQuery({
    queryKey: queryKeys.static.aboutUs,
    queryFn: async () => (await staticService.getAboutUs()).data.content,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useFaqs = () =>
  useQuery({
    queryKey: queryKeys.static.faqs,
    queryFn: async () => (await staticService.getFaqs()).data,
    staleTime: LOOKUP_STALE_TIME,
  })

export const useContactUs = () =>
  useMutation({ mutationFn: (payload: ContactUsPayload) => staticService.contactUs(payload) })
