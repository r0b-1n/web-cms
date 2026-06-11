import type { Page } from '@/payload-types'
import type { Locale } from '@/i18n/locales'

/** Locale-prefixed href for a (populated) page relation, or null. */
export function pageHref(
  page: Page | number | null | undefined,
  locale: Locale,
): string | null {
  if (!page || typeof page !== 'object' || !page.slug) return null
  return page.slug === 'home' ? `/${locale}` : `/${locale}${page.path ?? `/${page.slug}`}`
}
