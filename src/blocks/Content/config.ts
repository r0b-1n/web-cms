import type { Block, Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'
import { blockSettings } from '@/fields/blockSettings'

const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    defaultValue: 'oneThird',
    label: { de: 'Spaltenbreite', en: 'Size' },
    options: [
      {
        label: { de: 'Ein Drittel', en: 'One Third' },
        value: 'oneThird',
      },
      {
        label: { de: 'Hälfte', en: 'Half' },
        value: 'half',
      },
      {
        label: { de: 'Zwei Drittel', en: 'Two Thirds' },
        value: 'twoThirds',
      },
      {
        label: { de: 'Volle Breite', en: 'Full' },
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    editor: lexicalEditor({
      features: ({ rootFeatures }) => {
        return [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ]
      },
    }),
    label: false,
  },
  {
    name: 'enableLink',
    type: 'checkbox',
    label: { de: 'Link anzeigen', en: 'Enable Link' },
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => {
          return Boolean(siblingData?.enableLink)
        },
      },
    },
  }),
]

export const Content: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  fields: [
    {
      name: 'columns',
      type: 'array',
      label: { de: 'Spalten', en: 'Columns' },
      labels: {
        singular: { de: 'Spalte', en: 'Column' },
        plural: { de: 'Spalten', en: 'Columns' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Texte', en: 'Content' },
    singular: { de: 'Text', en: 'Content' },
  },
}
