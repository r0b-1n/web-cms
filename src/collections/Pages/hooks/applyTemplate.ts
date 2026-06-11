import type { CollectionBeforeChangeHook } from 'payload'

import type { Page } from '../../../payload-types'

/**
 * Copies a template's layout into a NEW page when the editor picked one
 * and the page has no blocks yet. Only the locale being edited is copied —
 * other locales are filled when the editor switches language and saves.
 */
export const applyTemplate: CollectionBeforeChangeHook<Page> = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create') return data
  const templateId = typeof data.template === 'object' ? data.template?.id : data.template
  if (!templateId || (data.layout?.length ?? 0) > 0) return data

  try {
    const template = await req.payload.findByID({
      collection: 'templates',
      id: templateId,
      depth: 0,
      locale: req.locale,
      req,
    })

    if (template?.layout?.length) {
      // strip block row ids so Payload creates fresh ones
      data.layout = template.layout.map(({ id: _id, ...block }) => block) as Page['layout']
    }
  } catch (err) {
    req.payload.logger.error({ err }, 'applyTemplate failed')
  }

  return data
}
