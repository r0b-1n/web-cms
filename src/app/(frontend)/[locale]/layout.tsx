import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import '../globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { isLocale, locales } from '@/i18n/locales'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { pageHref } from '@/utilities/pageHref'
import { ConsentBanner } from '@/consent/ConsentBanner'
import { GoogleAnalytics } from '@/consent/GoogleAnalytics'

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
  const privacyHref = pageHref(siteSettings?.legal?.privacyPage, locale)
  const gaMeasurementId = siteSettings?.tracking?.gaMeasurementId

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
        {/* Without JS the scroll-reveal classes must never hide content */}
        <noscript>
          <style>{`.reveal-fade,.reveal-slide-up{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header locale={locale} />
          {children}
          <Footer locale={locale} />
          <ConsentBanner privacyHref={privacyHref} />
          {gaMeasurementId && <GoogleAnalytics measurementId={gaMeasurementId} />}
        </Providers>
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
