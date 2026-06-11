import type { Block } from 'payload'

import { link } from '@/fields/link'
import { blockSettings } from '@/fields/blockSettings'
import { cardStyle } from '@/fields/cardStyle'

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  fields: [
    {
      name: 'plans',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Tarife', en: 'Plans' },
      labels: {
        singular: { de: 'Tarif', en: 'Plan' },
        plural: { de: 'Tarife', en: 'Plans' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: { de: 'Tarifname', en: 'Plan name' },
        },
        {
          name: 'price',
          type: 'text',
          required: true,
          label: { de: 'Preis', en: 'Price' },
          admin: {
            description: {
              de: 'Frei formulierbar, z.B. "49 €" oder "Auf Anfrage"',
              en: 'Free-form, e.g. "49 €" or "On request"',
            },
          },
        },
        {
          name: 'period',
          type: 'text',
          label: { de: 'Zeitraum, z.B. /Monat', en: 'Period, e.g. /month' },
        },
        {
          name: 'features',
          type: 'array',
          label: { de: 'Leistungen', en: 'Features' },
          labels: {
            singular: { de: 'Leistung', en: 'Feature' },
            plural: { de: 'Leistungen', en: 'Features' },
          },
          fields: [
            {
              name: 'feature',
              type: 'text',
              required: true,
              label: { de: 'Leistung', en: 'Feature' },
            },
          ],
        },
        {
          name: 'highlight',
          type: 'checkbox',
          label: { de: 'Hervorheben (empfohlener Tarif)', en: 'Highlight (recommended plan)' },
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
    cardStyle,
    blockSettings,
  ],
  labels: {
    singular: { de: 'Preistabelle', en: 'Pricing Table' },
    plural: { de: 'Preistabellen', en: 'Pricing Tables' },
  },
}
