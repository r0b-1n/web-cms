import type { Block } from 'payload'

import { link } from '@/fields/link'
import { blockSettings } from '@/fields/blockSettings'

export const Slider: Block = {
  slug: 'slider',
  interfaceName: 'SliderBlock',
  fields: [
    {
      name: 'slides',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Folien', en: 'Slides' },
      labels: {
        singular: { de: 'Folie', en: 'Slide' },
        plural: { de: 'Folien', en: 'Slides' },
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
        {
          name: 'heading',
          type: 'text',
          label: { de: 'Überschrift', en: 'Heading' },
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
      ],
    },
    {
      name: 'autoplay',
      type: 'checkbox',
      defaultValue: false,
      label: { de: 'Automatisch wechseln', en: 'Autoplay' },
    },
    {
      name: 'interval',
      type: 'number',
      defaultValue: 5,
      min: 2,
      max: 20,
      label: { de: 'Intervall (Sekunden)', en: 'Interval (seconds)' },
      admin: {
        condition: (_data, siblingData) => Boolean(siblingData?.autoplay),
      },
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Slider / Karussells', en: 'Sliders / Carousels' },
    singular: { de: 'Slider / Karussell', en: 'Slider / Carousel' },
  },
}
