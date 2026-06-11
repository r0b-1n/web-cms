import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { pageBlocks } from '../../blocks/pageBlocks'

/**
 * Reusable page layouts. Marketing builds a template in the same block
 * editor; new pages can copy a template's layout via the `template` field
 * on Pages (applyTemplate hook).
 */
export const Templates: CollectionConfig = {
  slug: 'templates',
  labels: {
    singular: { de: 'Vorlage', en: 'Template' },
    plural: { de: 'Vorlagen', en: 'Templates' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    description: {
      de: 'Wiederverwendbare Seitenaufbauten. Beim Anlegen einer neuen Seite als „Vorlage" auswählbar.',
      en: 'Reusable page layouts, selectable when creating a new page.',
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: { de: 'Name der Vorlage', en: 'Template name' },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: pageBlocks,
      localized: true,
      label: { de: 'Seitenaufbau', en: 'Layout' },
      labels: {
        singular: { de: 'Block', en: 'Block' },
        plural: { de: 'Blöcke', en: 'Blocks' },
      },
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
