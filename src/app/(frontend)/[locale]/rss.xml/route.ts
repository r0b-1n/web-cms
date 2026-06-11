import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

import { isLocale, type Locale } from '@/i18n/locales'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const getPostsRss = (locale: Locale) =>
  unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://example.com'

      const results = await payload.find({
        collection: 'posts',
        draft: false,
        limit: 50,
        locale,
        overrideAccess: false,
        sort: '-publishedAt',
        where: {
          _status: {
            equals: 'published',
          },
        },
        select: {
          title: true,
          slug: true,
          publishedAt: true,
          updatedAt: true,
          meta: true,
        },
      })

      const items = results.docs
        .filter((post) => Boolean(post.slug))
        .map((post) => {
          const link = `${SITE_URL}/${locale}/posts/${post.slug}`
          const pubDate = new Date(post.publishedAt ?? post.updatedAt).toUTCString()
          const description = post.meta?.description
            ? `\n      <description>${escapeXml(post.meta.description)}</description>`
            : ''

          return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${pubDate}</pubDate>${description}
    </item>`
        })
        .join('\n')

      return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>News</title>
    <link>${SITE_URL}/${locale}/posts</link>
    <description>Aktuelle News</description>
    <language>${locale}</language>
${items}
  </channel>
</rss>`
    },
    ['posts-rss', locale],
    {
      tags: ['posts-sitemap'],
    },
  )()

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params

  if (!isLocale(locale)) {
    return new Response('Not Found', { status: 404 })
  }

  const xml = await getPostsRss(locale)

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
