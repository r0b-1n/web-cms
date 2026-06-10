import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Divider: Block = {
  slug: 'divider',
  interfaceName: 'DividerBlock',
  fields: [
    {
      name: 'showLine',
      type: 'checkbox',
      defaultValue: true,
      label: { de: 'Linie anzeigen', en: 'Show line' },
      admin: {
        description: {
          de: 'Ohne Linie wirkt der Block als reiner Abstand (Höhe über Design → Abstand steuern)',
          en: 'Without a line the block acts as pure spacing (control height via Design → Vertical spacing)',
        },
      },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Trennlinie / Abstand', en: 'Divider / Spacer' },
    plural: { de: 'Trennlinien', en: 'Dividers' },
  },
}
