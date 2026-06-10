import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { blockSettings } from '@/fields/blockSettings'

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlock',
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      label: { de: 'Formular', en: 'Form' },
    },
    {
      name: 'enableIntro',
      type: 'checkbox',
      label: { de: 'Einleitungstext anzeigen', en: 'Enable Intro Content' },
    },
    {
      name: 'introContent',
      type: 'richText',
      admin: {
        condition: (_, { enableIntro }) => Boolean(enableIntro),
      },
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
      label: { de: 'Einleitungstext', en: 'Intro Content' },
    },
    blockSettings,
  ],
  graphQL: {
    singularName: 'FormBlock',
  },
  labels: {
    plural: { de: 'Formulare', en: 'Form Blocks' },
    singular: { de: 'Formular', en: 'Form Block' },
  },
}
