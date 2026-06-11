import type { CollectionConfig } from 'payload'

import { isAdmin } from '../../access/isAdmin'

/**
 * Audit trail — entries are written exclusively by hooks (logActivity),
 * never through the admin UI or API.
 */
export const ActivityLog: CollectionConfig = {
  slug: 'activity-log',
  labels: {
    singular: { de: 'Aktivität', en: 'Activity' },
    plural: { de: 'Aktivitätsprotokoll', en: 'Activity Log' },
  },
  access: {
    create: () => false,
    delete: isAdmin,
    read: isAdmin,
    update: () => false,
  },
  admin: {
    defaultColumns: ['createdAt', 'user', 'action', 'collectionSlug', 'docTitle'],
    useAsTitle: 'docTitle',
    description: {
      de: 'Wer hat wann was geändert. Einträge entstehen automatisch.',
      en: 'Who changed what and when. Entries are created automatically.',
    },
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      label: { de: 'Benutzer', en: 'User' },
      admin: { readOnly: true },
    },
    {
      name: 'action',
      type: 'select',
      required: true,
      label: { de: 'Aktion', en: 'Action' },
      options: [
        { label: { de: 'Erstellt', en: 'Created' }, value: 'create' },
        { label: { de: 'Geändert', en: 'Updated' }, value: 'update' },
        { label: { de: 'Gelöscht', en: 'Deleted' }, value: 'delete' },
        { label: { de: 'Anmeldung', en: 'Login' }, value: 'login' },
      ],
      admin: { readOnly: true },
    },
    {
      name: 'collectionSlug',
      type: 'text',
      label: { de: 'Bereich', en: 'Collection' },
      admin: { readOnly: true },
    },
    {
      name: 'docId',
      type: 'text',
      label: { de: 'Dokument-ID', en: 'Doc ID' },
      admin: { readOnly: true },
    },
    {
      name: 'docTitle',
      type: 'text',
      label: { de: 'Titel', en: 'Title' },
      admin: { readOnly: true },
    },
  ],
  timestamps: true,
}
