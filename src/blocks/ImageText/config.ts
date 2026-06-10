import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '@/fields/linkGroup'
import { blockSettings } from '@/fields/blockSettings'

export const ImageText: Block = {
  slug: 'imageText',
  interfaceName: 'ImageTextBlock',
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: { de: 'Bild', en: 'Image' },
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
      label: { de: 'Text', en: 'Text' },
    },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'left',
      label: { de: 'Bildposition', en: 'Image position' },
      options: [
        {
          label: { de: 'Links', en: 'Left' },
          value: 'left',
        },
        {
          label: { de: 'Rechts', en: 'Right' },
          value: 'right',
        },
      ],
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 1,
      },
    }),
    blockSettings,
  ],
  labels: {
    plural: { de: 'Bild + Text', en: 'Image + Text' },
    singular: { de: 'Bild + Text', en: 'Image + Text' },
  },
}
