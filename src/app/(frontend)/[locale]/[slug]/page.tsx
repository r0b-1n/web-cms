import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { homeStatic } from '@/endpoints/seed/home-static'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { defaultLocale, isLocale, locales, type Locale } from '@/i18n/locales'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })

  const params: { locale: Locale; slug: string }[] = []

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
      },
    })

    for (const doc of pages.docs ?? []) {
      if (doc.slug && doc.slug !== 'home') {
        params.push({ locale, slug: doc.slug })
      }
    }
  }

  return params
}

type Args = {
  params: Promise<{
    locale: string
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale, slug = 'home' } = await paramsPromise
  if (!isLocale(locale)) return null
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = `/${locale}/${decodedSlug}`
  let page: RequiredDataFromCollectionSlug<'pages'> | null

  page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  // Remove this code once your website is seeded
  if (!page && slug === 'home') {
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

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} locale={locale} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale, slug = 'home' } = await paramsPromise
  if (!isLocale(locale)) return {}
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  const pathname = decodedSlug === 'home' ? `/${locale}` : `/${locale}/${decodedSlug}`
  return generateMeta({ doc: page, pathname })
}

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

  // Untranslated documents stay reachable via their default-locale slug;
  // re-fetch by id so localized fields fall back per config.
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
