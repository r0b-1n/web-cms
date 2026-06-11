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
  /** Full nested path for pages (e.g. /unternehmen/team); falls back to slug */
  path?: string | null
  slug: string
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, locale, path, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const previewLocale = isLocale(locale) ? locale : defaultLocale

  let previewPath: string

  if (collection === 'pages') {
    if (slug === 'home') {
      previewPath = `/${previewLocale}`
    } else {
      const docPath = path ?? `/${slug}`
      // Encode each segment, keep the slashes
      const encoded = docPath
        .split('/')
        .map((segment) => encodeURIComponent(segment))
        .join('/')
      previewPath = `/${previewLocale}${encoded}`
    }
  } else {
    previewPath = `/${previewLocale}${collectionPrefixMap[collection]}/${encodeURIComponent(slug)}`
  }

  const encodedParams = new URLSearchParams({
    path: previewPath,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
