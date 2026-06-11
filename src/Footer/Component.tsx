import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/i18n/locales'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { CookieSettingsTrigger } from '@/consent/CookieSettingsTrigger'
import { dictionary } from '@/i18n/dictionary'
import { pageHref } from '@/utilities/pageHref'

export async function Footer({ locale }: { locale: Locale }) {
  const footerData = await getCachedGlobal('footer', 1, locale)()
  const siteSettings = await getCachedGlobal('site-settings', 1, locale)().catch(() => null)

  const navItems = footerData?.navItems || []
  const socialLinks = siteSettings?.socialLinks || []
  const t = dictionary[locale]

  const legalLinks = [
    { href: pageHref(siteSettings?.legal?.imprintPage, locale), label: 'Impressum' },
    { href: pageHref(siteSettings?.legal?.privacyPage, locale), label: t.consentPrivacyLink },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href))

  const platformNames: Record<string, string> = {
    facebook: 'Facebook',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    youtube: 'YouTube',
    x: 'X',
  }

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href={`/${locale}`}>
          <Logo />
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-white" key={i} {...link} />
            })}
          </nav>
          {socialLinks.length > 0 && (
            <nav className="flex gap-4">
              {socialLinks.map(({ platform, url }, i) => (
                <a
                  className="text-white opacity-80 hover:opacity-100"
                  href={url}
                  key={i}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {platformNames[platform] ?? platform}
                </a>
              ))}
            </nav>
          )}
          <nav className="flex flex-wrap gap-4 text-sm">
            {legalLinks.map(({ href, label }) => (
              <Link className="text-white opacity-80 hover:opacity-100" href={href} key={href}>
                {label}
              </Link>
            ))}
            <CookieSettingsTrigger className="text-white opacity-80 hover:opacity-100" />
          </nav>
        </div>
      </div>
    </footer>
  )
}
