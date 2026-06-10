import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Logos: Block = {
  slug: 'logos',
  interfaceName: 'LogosBlock',
  fields: [
    {
      name: 'grayscale',
      type: 'checkbox',
      defaultValue: true,
      label: { de: 'Logos in Graustufen', en: 'Logos in grayscale' },
    },
    {
      name: 'logos',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Logos', en: 'Logos' },
      labels: {
        singular: { de: 'Logo', en: 'Logo' },
        plural: { de: 'Logos', en: 'Logos' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: { de: 'Logo', en: 'Logo' },
        },
        {
          name: 'name',
          type: 'text',
          label: { de: 'Name (für Barrierefreiheit)', en: 'Name (for accessibility)' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Logo-Leiste', en: 'Logo Bar' },
    plural: { de: 'Logo-Leisten', en: 'Logo Bars' },
  },
}
