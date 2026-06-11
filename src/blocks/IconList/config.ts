import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'
import { iconField } from '@/fields/iconField'

export const IconList: Block = {
  slug: 'iconList',
  interfaceName: 'IconListBlock',
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Einträge', en: 'Items' },
      labels: {
        singular: { de: 'Eintrag', en: 'Item' },
        plural: { de: 'Einträge', en: 'Items' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        iconField({}),
        {
          name: 'text',
          type: 'text',
          required: true,
          label: { de: 'Text', en: 'Text' },
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '1',
      label: { de: 'Spalten', en: 'Columns' },
      options: [
        {
          label: { de: '1', en: '1' },
          value: '1',
        },
        {
          label: { de: '2', en: '2' },
          value: '2',
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Icon-Listen', en: 'Icon Lists' },
    singular: { de: 'Icon-Liste', en: 'Icon List' },
  },
}
