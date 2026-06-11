import type { CollectionConfig } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import { anyone } from '../../access/anyone'
import { authenticated } from '../../access/authenticated'
import { linkGroup } from '../../fields/linkGroup'

export const Popups: CollectionConfig = {
  slug: 'popups',
  labels: {
    singular: { de: 'Popup', en: 'Popup' },
    plural: { de: 'Popups', en: 'Popups' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'enabled', 'trigger', 'updatedAt'],
    description: {
      de: 'Hinweis-Fenster für Besucher (Aktionen, Ankündigungen). Erscheinen nach Auslöser, merken sich „geschlossen".',
      en: 'Visitor popups with triggers and dismissal memory.',
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: { de: 'Interner Name', en: 'Internal name' },
    },
    {
      name: 'enabled',
      type: 'checkbox',
      defaultValue: false,
      label: { de: 'Aktiv', en: 'Enabled' },
    },
    {
      name: 'heading',
      type: 'text',
      localized: true,
      label: { de: 'Überschrift', en: 'Heading' },
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { de: 'Inhalt', en: 'Content' },
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: { maxRows: 1 },
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'trigger',
          type: 'select',
          defaultValue: 'delay',
          label: { de: 'Auslöser', en: 'Trigger' },
          options: [
            { label: { de: 'Nach Zeit', en: 'After delay' }, value: 'delay' },
            { label: { de: 'Beim Scrollen', en: 'On scroll' }, value: 'scroll' },
            { label: { de: 'Beim Verlassen (Exit)', en: 'Exit intent' }, value: 'exit' },
          ],
        },
        {
          name: 'delaySeconds',
          type: 'number',
          defaultValue: 5,
          min: 1,
          max: 120,
          label: { de: 'Sekunden', en: 'Seconds' },
          admin: { condition: (_d, s) => s?.trigger === 'delay' },
        },
        {
          name: 'scrollPercent',
          type: 'number',
          defaultValue: 50,
          min: 5,
          max: 100,
          label: { de: 'Scroll-Tiefe (%)', en: 'Scroll depth (%)' },
          admin: { condition: (_d, s) => s?.trigger === 'scroll' },
        },
      ],
    },
    {
      name: 'frequency',
      type: 'select',
      defaultValue: 'session',
      label: { de: 'Häufigkeit nach Schließen', en: 'Frequency after dismissal' },
      options: [
        { label: { de: 'Einmal pro Sitzung', en: 'Once per session' }, value: 'session' },
        { label: { de: 'Einmal pro Tag', en: 'Once per day' }, value: 'day' },
        { label: { de: 'Bei jedem Seitenaufruf', en: 'Every page view' }, value: 'always' },
      ],
    },
    {
      name: 'showOn',
      type: 'select',
      defaultValue: 'all',
      label: { de: 'Anzeigen auf', en: 'Show on' },
      options: [
        { label: { de: 'Allen Seiten', en: 'All pages' }, value: 'all' },
        { label: { de: 'Nur ausgewählten Seiten', en: 'Selected pages only' }, value: 'include' },
      ],
    },
    {
      name: 'pages',
      type: 'relationship',
      relationTo: 'pages',
      hasMany: true,
      label: { de: 'Seiten', en: 'Pages' },
      admin: { condition: (_d, s) => s?.showOn === 'include' },
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, req: { payload, context } }) => {
        if (!context.disableRevalidate) {
          payload.logger.info('Revalidating popups')
          revalidateTag('popups', 'max')
          revalidatePath('/', 'layout')
        }
        return doc
      },
    ],
  },
}
