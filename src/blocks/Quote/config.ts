import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Quote: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      label: { de: 'Zitat', en: 'Quote' },
    },
    {
      name: 'author',
      type: 'text',
      label: { de: 'Name', en: 'Name' },
    },
    {
      name: 'role',
      type: 'text',
      label: { de: 'Position / Firma', en: 'Role / Company' },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      label: { de: 'Foto (optional)', en: 'Photo (optional)' },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Zitat / Testimonial', en: 'Quote / Testimonial' },
    plural: { de: 'Zitate', en: 'Quotes' },
  },
}
