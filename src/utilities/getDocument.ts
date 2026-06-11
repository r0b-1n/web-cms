import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

type Collection = keyof Config['collections']

// Used by PayloadRedirects when the redirect target reference arrives as an
// id (string/number) instead of a populated doc.
async function getDocument(collection: Collection, id: number | string, depth = 0) {
  const payload = await getPayload({ config: configPromise })

  try {
    return await payload.findByID({
      collection,
      id,
      depth,
      disableErrors: true,
    })
  } catch {
    return null
  }
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the doc id
 */
export const getCachedDocument = (collection: Collection, id: number | string) =>
  unstable_cache(async () => getDocument(collection, id), [collection, String(id)], {
    tags: [`${collection}_${id}`],
  })
