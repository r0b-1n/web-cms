import type { Block, Field } from 'payload'

import { link } from '@/fields/link'
import { blockSettings } from '@/fields/blockSettings'
import { cardStyle } from '@/fields/cardStyle'
import { iconField } from '@/fields/iconField'

const cardFields: Field[] = [
  {
    name: 'image',
    type: 'upload',
    relationTo: 'media',
    label: { de: 'Bild (optional)', en: 'Image (optional)' },
  },
  iconField({
    overrides: {
      label: { de: 'Icon (optional, statt Bild)', en: 'Icon (optional, instead of image)' },
    },
  }),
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
    name: 'enableLink',
    type: 'checkbox',
    label: { de: 'Link anzeigen', en: 'Enable Link' },
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
      },
    },
  }),
]

export const Cards: Block = {
  slug: 'cards',
  interfaceName: 'CardsBlock',
  fields: [
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      label: { de: 'Spalten pro Zeile', en: 'Columns per row' },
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
      name: 'cards',
      type: 'array',
      label: { de: 'Karten', en: 'Cards' },
      labels: {
        singular: { de: 'Karte', en: 'Card' },
        plural: { de: 'Karten', en: 'Cards' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: cardFields,
    },
    cardStyle,
    blockSettings,
  ],
  labels: {
    plural: { de: 'Karten-Raster', en: 'Card Grids' },
    singular: { de: 'Karten-Raster', en: 'Card Grid' },
  },
}
