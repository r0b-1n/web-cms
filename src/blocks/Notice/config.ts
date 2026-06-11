import type { Block } from 'payload'

import { link } from '@/fields/link'
import { blockSettings } from '@/fields/blockSettings'

export const Notice: Block = {
  slug: 'notice',
  interfaceName: 'NoticeBlock',
  fields: [
    {
      name: 'tone',
      type: 'select',
      defaultValue: 'info',
      label: { de: 'Tonalität', en: 'Tone' },
      options: [
        {
          label: { de: 'Hinweis', en: 'Info' },
          value: 'info',
        },
        {
          label: { de: 'Erfolg', en: 'Success' },
          value: 'success',
        },
        {
          label: { de: 'Warnung', en: 'Warning' },
          value: 'warning',
        },
      ],
    },
    {
      name: 'icon',
      type: 'text',
      label: { de: 'Icon', en: 'Icon' },
      admin: {
        description: {
          de: 'Optional: Emoji, z.B. 🎉',
          en: 'Optional: emoji, e.g. 🎉',
        },
      },
    },
    {
      name: 'text',
      type: 'text',
      required: true,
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
    blockSettings,
  ],
  labels: {
    singular: { de: 'Hinweisleiste', en: 'Notice' },
    plural: { de: 'Hinweisleisten', en: 'Notices' },
  },
}
