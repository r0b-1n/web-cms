import type { GlobalAfterChangeHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateSiteSettings: GlobalAfterChangeHook = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating site settings`)

    revalidateTag('global_site-settings', 'max')
    // Site settings feed the layout of every page (maintenance mode,
    // legal links, GA id) — bust the full route cache
    revalidatePath('/', 'layout')
  }

  return doc
}
