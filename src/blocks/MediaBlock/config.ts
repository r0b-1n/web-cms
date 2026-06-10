import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: { de: 'Bild/Video', en: 'Media' },
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Bilder/Videos', en: 'Media Blocks' },
    singular: { de: 'Bild/Video', en: 'Media Block' },
  },
}
