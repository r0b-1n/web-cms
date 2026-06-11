import type { Locale } from '@/i18n/locales'
import type { PopupData } from '@/components/PopupRenderer'

import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

/**
 * Cached fetch of all enabled popups for a locale, mapped to the plain
 * client shape (populated pages → path strings). Tag `popups` is
 * revalidated by the Popups afterChange hook.
 */
export const getCachedPopups = (locale: Locale) =>
  unstable_cache(
    async (): Promise<PopupData[]> => {
      const payload = await getPayload({ config: configPromise })

      const { docs } = await payload.find({
        collection: 'popups',
        where: { enabled: { equals: true } },
        locale,
        depth: 1,
        limit: 20,
        pagination: false,
      })

      return docs.map((popup) => ({
        id: popup.id,
        heading: popup.heading,
        content: popup.content,
        links: popup.links,
        trigger: popup.trigger,
        delaySeconds: popup.delaySeconds,
        scrollPercent: popup.scrollPercent,
        frequency: popup.frequency,
        showOn: popup.showOn,
        pagePaths: (popup.pages ?? [])
          .map((page) =>
            typeof page === 'object' ? (page.path ?? (page.slug ? `/${page.slug}` : null)) : null,
          )
          .filter((path): path is string => Boolean(path)),
      }))
    },
    ['popups', locale],
    { tags: ['popups'] },
  )
