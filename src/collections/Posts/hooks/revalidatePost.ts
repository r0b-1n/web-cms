import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

import { defaultLocale, locales } from '@/i18n/locales'

// Resolves the post path for every locale (slugs are localized)
const pathsForAllLocales = async (payload: Payload, id: number | string): Promise<string[]> => {
  try {
    const doc = await payload.findByID({
      collection: 'posts',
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
      return `/${locale}/posts/${slug}`
    })
  } catch {
    return []
  }
}

export const revalidatePost: CollectionAfterChangeHook<Post> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const paths = await pathsForAllLocales(payload, doc.id)

      for (const path of paths) {
        payload.logger.info(`Revalidating post at path: ${path}`)
        revalidatePath(path)
      }

      revalidateTag('posts-sitemap', 'max')
    }

    // If the post was previously published, we need to revalidate the old paths
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      for (const locale of locales) {
        const oldPath = `/${locale}/posts/${previousDoc.slug}`
        payload.logger.info(`Revalidating old post at path: ${oldPath}`)
        revalidatePath(oldPath)
      }

      revalidateTag('posts-sitemap', 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    for (const locale of locales) {
      revalidatePath(`/${locale}/posts/${doc?.slug}`)
    }
    revalidateTag('posts-sitemap', 'max')
  }

  return doc
}
