import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Progress: Block = {
  slug: 'progress',
  interfaceName: 'ProgressBlock',
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Balken', en: 'Bars' },
      labels: {
        singular: { de: 'Balken', en: 'Bar' },
        plural: { de: 'Balken', en: 'Bars' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: { de: 'Beschriftung', en: 'Label' },
        },
        {
          name: 'percent',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          label: { de: 'Prozent', en: 'Percent' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Fortschrittsbalken', en: 'Progress Bars' },
    singular: { de: 'Fortschrittsbalken', en: 'Progress Bar' },
  },
}
