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

  await log404(url)

  notFound()
}

// Fire-and-forget 404 logging (no IPs/user agents — GDPR). Never blocks
// or breaks the render.
async function log404(path: string): Promise<void> {
  try {
    const { getPayload } = await import('payload')
    const { default: configPromise } = await import('@payload-config')
    const payload = await getPayload({ config: configPromise })

    const existing = await payload.find({
      collection: 'not-found-log',
      limit: 1,
      overrideAccess: true,
      pagination: false,
      where: { path: { equals: path } },
    })

    const now = new Date().toISOString()

    if (existing.docs?.[0]) {
      await payload.update({
        collection: 'not-found-log',
        id: existing.docs[0].id,
        data: { count: (existing.docs[0].count ?? 0) + 1, lastSeenAt: now },
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'not-found-log',
        data: { path, count: 1, lastSeenAt: now },
        overrideAccess: true,
      })
    }
  } catch {
    // logging must never break the 404 page
  }
}
