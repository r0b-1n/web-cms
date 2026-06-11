import { ValidationError, type CollectionBeforeChangeHook } from 'payload'

import type { Page } from '../../../payload-types'

const MAX_DEPTH = 3

/**
 * Computes the stored, localized `path` from the breadcrumbs the nested-docs
 * plugin populated just before this hook (its hook is prepended). Top-level
 * pages keep `/<slug>`. Enforces a depth limit to bound cascade re-saves.
 */
export const computePagePath: CollectionBeforeChangeHook<Page> = ({ data, req }) => {
  const crumbs = data.breadcrumbs

  if ((crumbs?.length ?? 0) > MAX_DEPTH) {
    throw new ValidationError({
      errors: [
        {
          path: 'parent',
          message: `Maximal ${MAX_DEPTH} Ebenen sind erlaubt.`,
        },
      ],
      req,
    })
  }

  const url = crumbs?.[crumbs.length - 1]?.url

  data.path = url ?? (data.slug ? `/${data.slug}` : data.path)

  return data
}
