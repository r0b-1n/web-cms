import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { notFound } from 'next/navigation'

import { isLocale, type Locale } from '@/i18n/locales'
import { dictionary } from '@/i18n/dictionary'

export const revalidate = 600

type Args = {
  params: Promise<{
    category: string
    locale: string
  }>
}

async function queryCategory(slug: string, locale: Locale) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'categories',
    limit: 1,
    locale,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
}

export default async function Page({ params: paramsPromise }: Args) {
  const { category: categorySlug, locale } = await paramsPromise
  if (!isLocale(locale)) notFound()
  const t = dictionary[locale]

  const category = await queryCategory(decodeURIComponent(categorySlug), locale)
  if (!category) notFound()

  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    locale,
    overrideAccess: false,
    where: {
      categories: {
        in: [category.id],
      },
    },
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>{t.categoryHeading(category.title)}</h1>
        </div>
      </div>

      <div className="container mb-8">
        <PageRange
          collection="posts"
          currentPage={posts.page}
          limit={12}
          totalDocs={posts.totalDocs}
        />
      </div>

      <CollectionArchive posts={posts.docs} />
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { category: categorySlug, locale } = await paramsPromise
  if (!isLocale(locale)) return {}

  const category = await queryCategory(decodeURIComponent(categorySlug), locale)
  if (!category) return {}

  return {
    title: dictionary[locale].categoryHeading(category.title),
  }
}
