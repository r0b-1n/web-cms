import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

type LogArgs = {
  action: 'create' | 'update' | 'delete' | 'login'
  collectionSlug: string
  docId?: number | string | null
  docTitle?: string | null
}

export const logActivity = async (req: PayloadRequest, args: LogArgs): Promise<void> => {
  try {
    await req.payload.create({
      collection: 'activity-log',
      data: {
        user: req.user?.id ?? null,
        action: args.action,
        collectionSlug: args.collectionSlug,
        docId: args.docId != null ? String(args.docId) : null,
        docTitle: args.docTitle ?? null,
      },
      depth: 0,
      context: { disableRevalidate: true },
      // join the caller's transaction — avoids FK lock waits against
      // uncommitted rows (e.g. the users row during login)
      req,
    })
  } catch (err) {
    req.payload.logger.error({ err }, 'logActivity failed')
  }
}

/** afterChange logger — skips autosave draft updates and internal re-saves. */
export const logChange =
  (collectionSlug: string, titleField = 'title'): CollectionAfterChangeHook =>
  async ({ doc, operation, req, context }) => {
    if (context.pathResave || context.disableActivityLog) return doc
    // drafts autosave every 100ms — log only creates and published updates
    if (operation === 'update' && doc?._status === 'draft') return doc

    await logActivity(req, {
      action: operation === 'create' ? 'create' : 'update',
      collectionSlug,
      docId: doc?.id,
      docTitle: (doc?.[titleField] as string) ?? null,
    })
    return doc
  }

export const logDelete =
  (collectionSlug: string, titleField = 'title'): CollectionAfterDeleteHook =>
  async ({ doc, req, context }) => {
    if (context.disableActivityLog) return doc
    await logActivity(req, {
      action: 'delete',
      collectionSlug,
      docId: doc?.id,
      docTitle: (doc?.[titleField] as string) ?? null,
    })
    return doc
  }

export const logGlobalChange =
  (globalSlug: string): GlobalAfterChangeHook =>
  async ({ doc, req, context }) => {
    if (context.disableActivityLog) return doc
    await logActivity(req, {
      action: 'update',
      collectionSlug: globalSlug,
      docTitle: globalSlug,
    })
    return doc
  }
