import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Timeline: Block = {
  slug: 'timeline',
  interfaceName: 'TimelineBlock',
  fields: [
    {
      name: 'numbered',
      type: 'checkbox',
      defaultValue: true,
      label: { de: 'Schritte nummerieren', en: 'Number the steps' },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Schritte', en: 'Steps' },
      labels: {
        singular: { de: 'Schritt', en: 'Step' },
        plural: { de: 'Schritte', en: 'Steps' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: { de: 'Überschrift', en: 'Title' },
        },
        {
          name: 'text',
          type: 'textarea',
          label: { de: 'Text', en: 'Text' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { de: 'Bild (optional)', en: 'Image (optional)' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Ablauf / Schritte', en: 'Timeline / Steps' },
    plural: { de: 'Abläufe / Schritte', en: 'Timelines / Steps' },
  },
}
