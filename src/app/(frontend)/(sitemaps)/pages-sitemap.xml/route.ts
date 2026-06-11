import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

import { defaultLocale, locales } from '@/i18n/locales'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      locale: 'all',
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        path: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const defaultSitemap = locales.flatMap((locale) => [
      {
        loc: `${SITE_URL}/${locale}/search`,
        lastmod: dateFallback,
      },
      {
        loc: `${SITE_URL}/${locale}/posts`,
        lastmod: dateFallback,
      },
    ])

    const sitemap = results.docs
      ? results.docs.flatMap((page) => {
          // With locale: 'all' the localized slug/path are keyed by locale
          const slugByLocale = (page?.slug ?? {}) as unknown as Record<string, string | undefined>
          const pathByLocale = (page?.path ?? {}) as unknown as Record<string, string | undefined>

          return locales.flatMap((locale) => {
            const slug = slugByLocale[locale] ?? slugByLocale[defaultLocale]
            if (!slug) return []
            const path = pathByLocale[locale] ?? pathByLocale[defaultLocale] ?? `/${slug}`
            return [
              {
                loc: slug === 'home' ? `${SITE_URL}/${locale}` : `${SITE_URL}/${locale}${path}`,
                lastmod: page.updatedAt || dateFallback,
              },
            ]
          })
        })
      : []

    return [...defaultSitemap, ...sitemap]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
