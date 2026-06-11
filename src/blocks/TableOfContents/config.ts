import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const TableOfContents: Block = {
  slug: 'tableOfContents',
  dbName: 'toc',
  interfaceName: 'TableOfContentsBlock',
  labels: {
    singular: { de: 'Inhaltsverzeichnis', en: 'Table of Contents' },
    plural: { de: 'Inhaltsverzeichnisse', en: 'Tables of Contents' },
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Inhalt',
      label: { de: 'Überschrift', en: 'Heading' },
      admin: {
        description: {
          de: 'Der Block erstellt automatisch eine Liste der Überschriften (H2/H3) dieser Seite.',
          en: 'The block automatically generates a list of headings (H2/H3) on this page.',
        },
      },
    },
    blockSettings,
  ],
}
