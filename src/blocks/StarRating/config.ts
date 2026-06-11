import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const StarRating: Block = {
  slug: 'starRating',
  interfaceName: 'StarRatingBlock',
  fields: [
    {
      name: 'value',
      type: 'number',
      required: true,
      defaultValue: 5,
      min: 0,
      max: 5,
      admin: {
        step: 0.5,
      },
      label: { de: 'Bewertung (0–5)', en: 'Rating (0–5)' },
    },
    {
      name: 'label',
      type: 'text',
      label: { de: 'Beschriftung', en: 'Label' },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Sterne-Bewertung', en: 'Star Rating' },
    plural: { de: 'Sterne-Bewertungen', en: 'Star Ratings' },
  },
}
