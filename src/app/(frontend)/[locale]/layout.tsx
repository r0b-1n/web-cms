import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Logo } from '@/components/Logo/Logo'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode, headers as nextHeaders } from 'next/headers'
import { notFound } from 'next/navigation'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

import '../globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { isLocale, locales } from '@/i18n/locales'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { pageHref } from '@/utilities/pageHref'
import { ConsentBanner } from '@/consent/ConsentBanner'
import { GoogleAnalytics } from '@/consent/GoogleAnalytics'
import { PopupRenderer } from '@/components/PopupRenderer'
import { getCachedPopups } from '@/utilities/getPopups'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

type Args = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function RootLayout({ children, params }: Args) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const { isEnabled } = await draftMode()

  const siteSettings = await getCachedGlobal('site-settings', 1, locale)().catch(() => null)
  const popups = await getCachedPopups(locale)().catch(() => [])
  const privacyHref = pageHref(siteSettings?.legal?.privacyPage, locale)
  const gaMeasurementId = siteSettings?.tracking?.gaMeasurementId
  const headSnippet = siteSettings?.codeSnippets?.head
  const bodyEndSnippet = siteSettings?.codeSnippets?.bodyEnd

  // Maintenance mode: anonymous visitors get a splash; logged-in users and
  // draft previews keep seeing the site. Auth is only checked when enabled.
  let maintenanceActive = false
  let maintenanceForVisitor = false
  if (siteSettings?.maintenance?.enabled) {
    maintenanceActive = true
    if (!isEnabled) {
      try {
        const payload = await getPayload({ config: configPromise })
        const { user } = await payload.auth({ headers: await nextHeaders() })
        maintenanceForVisitor = !user
      } catch {
        maintenanceForVisitor = true
      }
    }
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteSettings?.siteName || 'Website',
    url: `${getServerSideURL()}/${locale}`,
    logo: `${getServerSideURL()}/logo.svg`,
    ...(siteSettings?.socialLinks?.length
      ? { sameAs: siteSettings.socialLinks.map((s) => s.url) }
      : {}),
  }

  if (maintenanceForVisitor) {
    return (
      <html
        className={cn(GeistSans.variable, GeistMono.variable)}
        data-theme="light"
        lang={locale}
      >
        <body>
          <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
            <Logo />
            <h1 className="text-2xl font-semibold">{siteSettings?.siteName || 'Website'}</h1>
            <p className="max-w-md text-muted-foreground">
              {siteSettings?.maintenance?.message || 'Wir sind bald wieder für Sie da.'}
            </p>
          </main>
        </body>
      </html>
    )
  }

  return (
    <html
      className={cn(GeistSans.variable, GeistMono.variable)}
      data-theme="light"
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link
          href={`/${locale}/rss.xml`}
          rel="alternate"
          title="RSS"
          type="application/rss+xml"
        />
        {/* Without JS the scroll-reveal classes must never hide content */}
        <noscript>
          <style>{`.reveal-fade,.reveal-slide-up{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {headSnippet && <div dangerouslySetInnerHTML={{ __html: headSnippet }} hidden />}
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          type="application/ld+json"
        />
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          {maintenanceActive && (
            <div className="bg-warning px-4 py-2 text-center text-sm">
              Wartungsmodus aktiv — Besucher sehen nur die Hinweisseite.
            </div>
          )}

          <Header locale={locale} />
          {children}
          <Footer locale={locale} />
          <ConsentBanner privacyHref={privacyHref} />
          {gaMeasurementId && <GoogleAnalytics measurementId={gaMeasurementId} />}
          {popups.length > 0 && <PopupRenderer locale={locale} popups={popups} />}
        </Providers>
        {bodyEndSnippet && <div dangerouslySetInnerHTML={{ __html: bodyEndSnippet }} hidden />}
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}
