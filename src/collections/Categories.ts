import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { logChange, logDelete } from '../utilities/logActivity'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  trash: true,
  hooks: {
    afterChange: [logChange('categories')],
    afterDelete: [logDelete('categories')],
  },
  labels: {
    singular: { de: 'Kategorie', en: 'Category' },
    plural: { de: 'Kategorien', en: 'Categories' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: { de: 'Titel', en: 'Title' },
    },
    slugField({
      position: undefined,
    }),
  ],
}
