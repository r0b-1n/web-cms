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

    if (typeof redirectItem.to?.reference?.value === 'string') {
      const collection = redirectItem.to?.reference?.relationTo
      const id = redirectItem.to?.reference?.value

      const document = (await getCachedDocument(collection, id)()) as Page | Post
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        document?.slug
      }`
    } else {
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        typeof redirectItem.to?.reference?.value === 'object'
          ? redirectItem.to?.reference?.value?.slug
          : ''
      }`
    }

    if (redirectUrl) redirect(localizeHref(redirectUrl, locale))
  }

  if (disableNotFound) return null

  notFound()
}
