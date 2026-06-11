import type { CollectionAfterChangeHook } from 'payload'

import type { Page } from '../../../payload-types'

import { locales, type Locale } from '@/i18n/locales'

const idOf = (value: Page['parent']): number | null =>
  typeof value === 'object' && value !== null ? value.id : (value ?? null)

/**
 * The nested-docs plugin re-saves children only in req.locale. This hook
 * covers the other locales: on a published UPDATE with a parent or slug
 * change it re-saves the doc itself (parent change) and its direct children
 * in every other locale that actually has content there, re-running
 * breadcrumb + path computation. Creates are skipped (no stale paths exist).
 * Updates intentionally run OUTSIDE the request transaction (no `req`):
 * a failing locale re-save must never abort the editor's save.
 */
export const resavePathsAcrossLocales: CollectionAfterChangeHook<Page> = async ({
  doc,
  operation,
  previousDoc,
  req,
  context,
}) => {
  if (context.pathResave || operation === 'create' || doc._status !== 'published') return doc

  const parentChanged = idOf(doc.parent) !== idOf(previousDoc?.parent)
  const slugChanged = doc.slug !== previousDoc?.slug
  if (!parentChanged && !slugChanged) return doc

  const otherLocales = locales.filter((l) => l !== req.locale) as Locale[]
  const ctx = { pathResave: true, disableRevalidate: false }

  // Which locales have their own slug? (locale: 'all' → slug keyed by locale)
  const localesWithContent = async (id: number | string): Promise<Set<string>> => {
    const full = await req.payload.findByID({
      collection: 'pages',
      id,
      depth: 0,
      draft: true,
      locale: 'all',
      overrideAccess: true,
      select: { slug: true },
    })
    const slugByLocale = (full?.slug ?? {}) as unknown as Record<string, string | undefined>
    return new Set(Object.keys(slugByLocale).filter((l) => Boolean(slugByLocale[l])))
  }

  try {
    if (parentChanged) {
      const has = await localesWithContent(doc.id)
      for (const locale of otherLocales) {
        if (!has.has(locale)) continue
        await req.payload.update({
          collection: 'pages',
          id: doc.id,
          locale,
          data: {},
          depth: 0,
          context: ctx,
        })
      }
    }

    const children = await req.payload.find({
      collection: 'pages',
      depth: 0,
      draft: true,
      limit: 0,
      pagination: false,
      overrideAccess: true,
      select: { slug: true },
      where: { parent: { equals: doc.id } },
    })

    for (const child of children.docs) {
      const has = await localesWithContent(child.id)
      for (const locale of otherLocales) {
        if (!has.has(locale)) continue
        const localized = await req.payload.findByID({
          collection: 'pages',
          id: child.id,
          depth: 0,
          draft: true,
          locale,
          overrideAccess: true,
          select: { _status: true },
        })
        await req.payload.update({
          collection: 'pages',
          id: child.id,
          locale,
          data: {},
          draft: (localized as Page & { _status?: string })?._status !== 'published',
          depth: 0,
          context: ctx,
        })
      }
    }
  } catch (err) {
    req.payload.logger.error({ err }, 'resavePathsAcrossLocales failed')
  }

  return doc
}
