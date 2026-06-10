import type { Block, Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { blockSettings } from '@/fields/blockSettings'

const itemFields: Field[] = [
  {
    name: 'question',
    type: 'text',
    required: true,
    label: { de: 'Frage / Titel', en: 'Question / Title' },
  },
  {
    name: 'answer',
    type: 'richText',
    required: true,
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
    label: { de: 'Antwort / Inhalt', en: 'Answer / Content' },
  },
]

export const Accordion: Block = {
  slug: 'accordion',
  interfaceName: 'AccordionBlock',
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
      fields: itemFields,
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Akkordeons (FAQ)', en: 'Accordions (FAQ)' },
    singular: { de: 'Akkordeon (FAQ)', en: 'Accordion (FAQ)' },
  },
}
