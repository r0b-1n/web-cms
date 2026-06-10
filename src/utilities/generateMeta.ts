import type { Metadata } from 'next'

import type { Media, Page, Post, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'
import { getCachedGlobal } from './getGlobals'
import { defaultLocale, isLocale, locales, swapLocale } from '@/i18n/locales'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()

  let url = serverUrl + '/website-template-OG.webp'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Post> | null
  /** Locale-prefixed pathname of the current page, used for canonical + hreflang */
  pathname?: string
}): Promise<Metadata> => {
  const { doc, pathname } = args

  const maybeLocale = pathname?.split('/')[1]
  const locale = isLocale(maybeLocale) ? maybeLocale : defaultLocale
  const siteSettings = await getCachedGlobal('site-settings', 1, locale)().catch(() => null)
  const siteName = siteSettings?.siteName || 'Website'

  const ogImage = getImageURL(doc?.meta?.image ?? siteSettings?.defaultOGImage)

  const title = doc?.meta?.title ? `${doc.meta.title} | ${siteName}` : siteName

  return {
    description: doc?.meta?.description,
    ...(pathname
      ? {
          alternates: {
            canonical: pathname,
            languages: {
              ...Object.fromEntries(locales.map((l) => [l, swapLocale(pathname, l)])),
              'x-default': swapLocale(pathname, defaultLocale),
            },
          },
        }
      : {}),
    openGraph: mergeOpenGraph({
      description: doc?.meta?.description || '',
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: Array.isArray(doc?.slug) ? doc?.slug.join('/') : '/',
    }),
    title,
  }
}
