import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Share: Block = {
  slug: 'share',
  interfaceName: 'ShareBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { de: 'Überschrift (optional)', en: 'Heading (optional)' },
      admin: {
        description: {
          de: 'z.B. "Beitrag teilen"',
          en: 'e.g. "Share this post"',
        },
      },
    },
    {
      name: 'platforms',
      type: 'select',
      hasMany: true,
      defaultValue: ['linkedin', 'email'],
      label: { de: 'Plattformen', en: 'Platforms' },
      options: [
        {
          label: { de: 'LinkedIn', en: 'LinkedIn' },
          value: 'linkedin',
        },
        {
          label: { de: 'X (Twitter)', en: 'X (Twitter)' },
          value: 'x',
        },
        {
          label: { de: 'Facebook', en: 'Facebook' },
          value: 'facebook',
        },
        {
          label: { de: 'WhatsApp', en: 'WhatsApp' },
          value: 'whatsapp',
        },
        {
          label: { de: 'E-Mail', en: 'Email' },
          value: 'email',
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Teilen-Buttons', en: 'Share Buttons' },
    plural: { de: 'Teilen-Buttons', en: 'Share Buttons' },
  },
}
