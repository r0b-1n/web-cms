import type { Field } from 'payload'

import { cardStyleTokens } from '@/design/tokens'

export const cardStyle: Field = {
  name: 'cardStyle',
  type: 'select',
  defaultValue: 'default',
  label: { de: 'Kartenstil', en: 'Card style' },
  options: cardStyleTokens.map((token) => ({
    label: token.label,
    value: token.value,
  })),
}
