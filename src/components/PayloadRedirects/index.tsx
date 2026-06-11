import type React from 'react'
import type { Page, Post } from '@/payload-types'

import { getCachedDocument } from '@/utilities/getDocument'
import { getCachedRedirects } from '@/utilities/getRedirects'
import { notFound, redirect } from 'next/navigation'
import { defaultLocale, isLocale, localizeHref } from '@/i18n/locales'

interface Props {
  disableNotFound?: boolean
  url: string
}

/* This component helps us with SSR based dynamic redirects */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  // Redirects are maintained without a locale prefix; match both variants
  const [, maybeLocale, ...rest] = url.split('/')
  const locale = isLocale(maybeLocale) ? maybeLocale : defaultLocale
  const unlocalizedUrl = isLocale(maybeLocale) ? `/${rest.join('/')}` : url

  const redirectItem = redirects.find(
    (redirect) => redirect.from === url || redirect.from === unlocalizedUrl,
  )

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(localizeHref(redirectItem.to.url, locale))
    }

    let redirectUrl: string

    const buildTarget = (doc: Page | Post | null | undefined, relationTo: string): string => {
      if (!doc) return ''
      if (relationTo === 'pages') {
        const page = doc as Page
        return page.slug === 'home' ? '/' : (page.path ?? `/${page.slug}`)
      }
      return `/${relationTo}/${doc.slug}`
    }

    const relationTo = redirectItem.to?.reference?.relationTo ?? 'pages'

    if (
      typeof redirectItem.to?.reference?.value === 'string' ||
      typeof redirectItem.to?.reference?.value === 'number'
    ) {
      const document = (await getCachedDocument(
        relationTo,
        redirectItem.to.reference.value,
      )()) as Page | Post | null
      redirectUrl = buildTarget(document, relationTo)
    } else {
      redirectUrl = buildTarget(
        typeof redirectItem.to?.reference?.value === 'object'
          ? (redirectItem.to?.reference?.value as Page | Post)
          : null,
        relationTo,
      )
    }

    if (redirectUrl) redirect(localizeHref(redirectUrl, locale))
  }

  if (disableNotFound) return null

  notFound()
}
