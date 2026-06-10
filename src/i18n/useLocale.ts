'use client'

import { useParams } from 'next/navigation'

import { defaultLocale, isLocale, type Locale } from './locales'

/** Returns the active content locale from the `[locale]` route segment. */
export function useLocale(): Locale {
  const params = useParams()
  const locale = typeof params?.locale === 'string' ? params.locale : undefined
  return isLocale(locale) ? locale : defaultLocale
}
