import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  fields: [
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      label: { de: 'Spalten', en: 'Columns' },
      options: [
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '4', value: '4' },
      ],
    },
    {
      name: 'images',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Bilder', en: 'Images' },
      labels: {
        singular: { de: 'Bild', en: 'Image' },
        plural: { de: 'Bilder', en: 'Images' },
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
          label: { de: 'Bild', en: 'Image' },
        },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      label: { de: 'Anordnung', en: 'Layout' },
      options: [
        { label: { de: 'Raster', en: 'Grid' }, value: 'grid' },
        { label: { de: 'Masonry (versetzt)', en: 'Masonry' }, value: 'masonry' },
      ],
    },
    {
      name: 'lightbox',
      type: 'checkbox',
      defaultValue: false,
      label: { de: 'Lightbox (Klick vergrößert)', en: 'Lightbox (click to enlarge)' },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Galerie', en: 'Gallery' },
    plural: { de: 'Galerien', en: 'Galleries' },
  },
}
