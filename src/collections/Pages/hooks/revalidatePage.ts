import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

import { defaultLocale, locales } from '@/i18n/locales'

// Resolves the page path for every locale (slugs are localized)
const pathsForAllLocales = async (payload: Payload, id: number | string): Promise<string[]> => {
  try {
    const doc = await payload.findByID({
      collection: 'pages',
      id,
      depth: 0,
      draft: false,
      locale: 'all',
      overrideAccess: true,
      select: { slug: true },
    })

    const slugByLocale = (doc?.slug ?? {}) as unknown as Record<string, string | undefined>

    return locales.map((locale) => {
      const slug = slugByLocale[locale] ?? slugByLocale[defaultLocale]
      return slug === 'home' ? `/${locale}` : `/${locale}/${slug}`
    })
  } catch {
    return []
  }
}

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const paths = await pathsForAllLocales(payload, doc.id)

      for (const path of paths) {
        payload.logger.info(`Revalidating page at path: ${path}`)
        revalidatePath(path)
      }

      revalidateTag('pages-sitemap', 'max')
    }

    // If the page was previously published, we need to revalidate the old paths
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      for (const locale of locales) {
        const oldPath =
          previousDoc.slug === 'home' ? `/${locale}` : `/${locale}/${previousDoc.slug}`
        payload.logger.info(`Revalidating old page at path: ${oldPath}`)
        revalidatePath(oldPath)
      }

      revalidateTag('pages-sitemap', 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    for (const locale of locales) {
      const path = doc?.slug === 'home' ? `/${locale}` : `/${locale}/${doc?.slug}`
      revalidatePath(path)
    }
    revalidateTag('pages-sitemap', 'max')
  }

  return doc
}
