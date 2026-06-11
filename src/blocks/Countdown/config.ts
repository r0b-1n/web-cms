import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Countdown: Block = {
  slug: 'countdown',
  interfaceName: 'CountdownBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { de: 'Überschrift', en: 'Heading' },
    },
    {
      name: 'targetDate',
      type: 'date',
      required: true,
      label: { de: 'Zieldatum', en: 'Target date' },
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'expiredText',
      type: 'text',
      label: { de: 'Text nach Ablauf', en: 'Text after expiry' },
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Countdowns', en: 'Countdowns' },
    singular: { de: 'Countdown', en: 'Countdown' },
  },
}
