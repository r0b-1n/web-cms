import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Stats: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  fields: [
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      label: { de: 'Spalten', en: 'Columns' },
      options: [
        {
          label: { de: '2', en: '2' },
          value: '2',
        },
        {
          label: { de: '3', en: '3' },
          value: '3',
        },
        {
          label: { de: '4', en: '4' },
          value: '4',
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Kennzahlen', en: 'Stats' },
      labels: {
        singular: { de: 'Kennzahl', en: 'Stat' },
        plural: { de: 'Kennzahlen', en: 'Stats' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'value',
          type: 'number',
          required: true,
          label: { de: 'Zahl', en: 'Value' },
        },
        {
          name: 'suffix',
          type: 'text',
          label: { de: 'Zusatz, z.B. + oder %', en: 'Suffix, e.g. + or %' },
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          label: { de: 'Beschriftung', en: 'Label' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Zahlen & Fakten', en: 'Stats' },
    singular: { de: 'Zahlen & Fakten', en: 'Stats' },
  },
}
