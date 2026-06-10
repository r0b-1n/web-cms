// Single source of truth for content locales.
// Used by the Payload config (admin) and the frontend (routing, switcher, sitemap).
export const locales = ['de', 'en', 'fr'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'de'

export const localeLabels: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
}

export function isLocale(value: string | undefined): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

/**
 * Prefixes an internal href with the given locale (`/about` → `/en/about`).
 * External URLs and already-localized paths are returned unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith('/')) return href
  const first = href.split('/')[1]
  if (isLocale(first)) return href
  return `/${locale}${href === '/' ? '' : href}`
}

/** Replaces the locale prefix of a pathname (`/de/ueber-uns` + `en` → `/en/ueber-uns`). */
export function swapLocale(pathname: string, locale: Locale): string {
  const segments = pathname.split('/')
  if (isLocale(segments[1])) {
    segments[1] = locale
    return segments.join('/') || `/${locale}`
  }
  return `/${locale}${pathname === '/' ? '' : pathname}`
}
