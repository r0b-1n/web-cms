'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

import { cn } from '@/utilities/ui'
import { locales, swapLocale } from '@/i18n/locales'
import { useLocale } from '@/i18n/useLocale'

/**
 * Switches the current page to another locale by swapping the locale prefix.
 * Untranslated documents keep working through the default-locale slug fallback.
 */
export const LocaleSwitcher: React.FC<{ className?: string }> = ({ className }) => {
  const pathname = usePathname()
  const activeLocale = useLocale()

  return (
    <nav aria-label="Sprachauswahl" className={cn('flex items-center gap-2', className)}>
      {locales.map((locale) => (
        <Link
          className={cn(
            'text-sm uppercase',
            locale === activeLocale ? 'font-bold underline' : 'opacity-70 hover:opacity-100',
          )}
          href={swapLocale(pathname, locale)}
          hrefLang={locale}
          key={locale}
        >
          {locale}
        </Link>
      ))}
    </nav>
  )
}
