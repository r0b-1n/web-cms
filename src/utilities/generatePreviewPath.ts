import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import { PayloadRequest, CollectionSlug } from 'payload'

import { defaultLocale, isLocale } from '@/i18n/locales'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  posts: '/posts',
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  locale?: string
  slug: string
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, locale, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const previewLocale = isLocale(locale) ? locale : defaultLocale

  // Encode to support slugs with special characters
  const encodedSlug = encodeURIComponent(slug)

  const path =
    collection === 'pages' && slug === 'home'
      ? `/${previewLocale}`
      : `/${previewLocale}${collectionPrefixMap[collection]}/${encodedSlug}`

  const encodedParams = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
