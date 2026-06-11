import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { blockSettings } from '@/fields/blockSettings'

export const Tabs: Block = {
  slug: 'tabs',
  interfaceName: 'TabsBlock',
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Tabs', en: 'Tabs' },
      labels: {
        singular: { de: 'Tab', en: 'Tab' },
        plural: { de: 'Tabs', en: 'Tabs' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: { de: 'Tab-Beschriftung', en: 'Tab label' },
        },
        {
          name: 'content',
          type: 'richText',
          required: true,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
          label: { de: 'Inhalt', en: 'Content' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Tabs', en: 'Tabs' },
    singular: { de: 'Tabs', en: 'Tabs' },
  },
}
