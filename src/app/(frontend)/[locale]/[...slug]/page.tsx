import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { homeStatic } from '@/endpoints/seed/home-static'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { defaultLocale, isLocale, locales, type Locale } from '@/i18n/locales'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })

  const params: { locale: Locale; slug: string[] }[] = []

  for (const locale of locales) {
    const pages = await payload.find({
      collection: 'pages',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
        path: true,
      },
    })

    for (const doc of pages.docs ?? []) {
      if (!doc.slug || doc.slug === 'home') continue
      const path = doc.path ?? `/${doc.slug}`
      params.push({ locale, slug: path.split('/').filter(Boolean) })
    }
  }

  return params
}

type Args = {
  params: Promise<{
    locale: string
    slug?: string[]
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale, slug } = await paramsPromise
  if (!isLocale(locale)) return null

  const segments = (slug ?? ['home']).map(decodeURIComponent)
  const path = `/${segments.join('/')}`
  const url = path === '/home' ? `/${locale}` : `/${locale}${path}`

  let page: RequiredDataFromCollectionSlug<'pages'> | null

  page = await queryPageByPath({ path, locale })

  // Legacy safety net: single segment + path miss → old slug lookup
  // (covers docs whose path field has not been backfilled yet)
  if (!page && segments.length === 1) {
    page = await queryPageBySlug({ slug: segments[0], locale })
  }

  // Remove this code once your website is seeded
  if (!page && path === '/home') {
    page = homeStatic
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

  return (
    <article className="pt-16 pb-24">
      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {(page.breadcrumbs?.length ?? 0) > 1 && (
        <div className="container mb-8">
          <Breadcrumbs items={page.breadcrumbs} locale={locale} />
        </div>
      )}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} locale={locale} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale, slug } = await paramsPromise
  if (!isLocale(locale)) return {}

  const segments = (slug ?? ['home']).map(decodeURIComponent)
  const path = `/${segments.join('/')}`

  let page = await queryPageByPath({ path, locale })
  if (!page && segments.length === 1) {
    page = await queryPageBySlug({ slug: segments[0], locale })
  }

  const pathname = path === '/home' ? `/${locale}` : `/${locale}${path}`
  return generateMeta({ doc: page, pathname })
}

const queryPageByPath = cache(async ({ path, locale }: { path: string; locale: Locale }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    locale,
    pagination: false,
    overrideAccess: draft,
    where: {
      path: {
        equals: path,
      },
    },
  })

  if (result.docs?.[0]) return result.docs[0]

  // Untranslated documents stay reachable via their default-locale path;
  // re-fetch by id so localized fields fall back per config.
  if (locale !== defaultLocale) {
    const fallback = await payload.find({
      collection: 'pages',
      draft,
      limit: 1,
      locale: defaultLocale,
      pagination: false,
      overrideAccess: draft,
      select: { path: true },
      where: {
        path: {
          equals: path,
        },
      },
    })

    const id = fallback.docs?.[0]?.id
    if (id) {
      return await payload.findByID({
        collection: 'pages',
        id,
        draft,
        locale,
        overrideAccess: draft,
      })
    }
  }

  return null
})

const queryPageBySlug = cache(async ({ slug, locale }: { slug: string; locale: Locale }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    locale,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  if (result.docs?.[0]) return result.docs[0]

  if (locale !== defaultLocale) {
    const fallback = await payload.find({
      collection: 'pages',
      draft,
      limit: 1,
      locale: defaultLocale,
      pagination: false,
      overrideAccess: draft,
      select: { slug: true },
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    const id = fallback.docs?.[0]?.id
    if (id) {
      return await payload.findByID({
        collection: 'pages',
        id,
        draft,
        locale,
        overrideAccess: draft,
      })
    }
  }

  return null
})
