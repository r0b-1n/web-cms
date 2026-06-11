import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { isAdmin } from '../../access/isAdmin'

/**
 * 404 monitor — entries are upserted by the frontend (PayloadRedirects)
 * when visitors hit missing URLs. No IPs or user agents are stored (GDPR).
 * Marketing uses this list to create redirects for frequent broken links.
 */
export const NotFoundLog: CollectionConfig = {
  slug: 'not-found-log',
  labels: {
    singular: { de: '404-Treffer', en: '404 hit' },
    plural: { de: '404-Protokoll', en: '404 Log' },
  },
  access: {
    create: () => false,
    delete: isAdmin,
    read: authenticated,
    update: () => false,
  },
  admin: {
    defaultColumns: ['path', 'count', 'lastSeenAt'],
    useAsTitle: 'path',
    description: {
      de: 'Aufgerufene Adressen ohne Seite. Bei häufigen Treffern unter „Redirects" eine Weiterleitung anlegen.',
      en: 'Requested URLs without a page. Create a redirect for frequent hits.',
    },
  },
  fields: [
    {
      name: 'path',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: { de: 'Pfad', en: 'Path' },
      admin: { readOnly: true },
    },
    {
      name: 'count',
      type: 'number',
      defaultValue: 1,
      label: { de: 'Anzahl', en: 'Count' },
      admin: { readOnly: true },
    },
    {
      name: 'lastSeenAt',
      type: 'date',
      label: { de: 'Zuletzt aufgerufen', en: 'Last seen' },
      admin: { readOnly: true },
    },
  ],
  timestamps: true,
}
