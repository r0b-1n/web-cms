import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { blockSettings } from '@/fields/blockSettings'

export const Archive: Block = {
  slug: 'archive',
  interfaceName: 'ArchiveBlock',
  fields: [
    {
      name: 'introContent',
      type: 'richText',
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
    {
      name: 'populateBy',
      type: 'select',
      defaultValue: 'collection',
      label: { de: 'Beiträge auswählen per', en: 'Populate by' },
      options: [
        {
          label: { de: 'Automatisch (nach Kategorie)', en: 'Collection' },
          value: 'collection',
        },
        {
          label: { de: 'Manuelle Auswahl', en: 'Individual Selection' },
          value: 'selection',
        },
      ],
    },
    {
      name: 'relationTo',
      type: 'select',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      defaultValue: 'posts',
      label: { de: 'Inhaltstyp', en: 'Collections To Show' },
      options: [
        {
          label: { de: 'News', en: 'Posts' },
          value: 'posts',
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      hasMany: true,
      label: { de: 'Kategorien einschränken', en: 'Categories To Show' },
      relationTo: 'categories',
    },
    {
      name: 'limit',
      type: 'number',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
        step: 1,
      },
      defaultValue: 10,
      label: { de: 'Maximale Anzahl', en: 'Limit' },
    },
    {
      name: 'selectedDocs',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'selection',
      },
      hasMany: true,
      label: { de: 'Ausgewählte Beiträge', en: 'Selection' },
      relationTo: ['posts'],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'News-Listen', en: 'Archives' },
    singular: { de: 'News-Liste', en: 'Archive' },
  },
}
