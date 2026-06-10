import type { Field } from 'payload'

import { colorTokens, spacingTokens, widthTokens } from '@/design/tokens'

/**
 * Shared "Design" controls embedded by every layout block.
 * All fields are optional with sensible defaults — editors can ignore them
 * entirely and still get correct output. Rendered by `BlockWrapper`.
 */
export const blockSettings: Field = {
  name: 'settings',
  type: 'group',
  label: { de: 'Design', en: 'Design' },
  fields: [
    {
      name: 'background',
      type: 'select',
      defaultValue: 'default',
      label: { de: 'Hintergrundfarbe', en: 'Background color' },
      options: colorTokens.map((token) => ({ label: token.label, value: token.value })),
    },
    {
      name: 'spacing',
      type: 'select',
      defaultValue: 'normal',
      label: { de: 'Abstand oben/unten', en: 'Vertical spacing' },
      options: spacingTokens.map((token) => ({ label: token.label, value: token.value })),
    },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'normal',
      label: { de: 'Inhaltsbreite', en: 'Content width' },
      options: widthTokens.map((token) => ({ label: token.label, value: token.value })),
    },
    {
      name: 'anchorId',
      type: 'text',
      label: { de: 'Anker-ID', en: 'Anchor ID' },
      admin: {
        description: {
          de: 'Optional: Sprungmarke für Links innerhalb der Seite (z.B. "kontakt")',
          en: 'Optional: anchor for in-page links (e.g. "contact")',
        },
      },
    },
  ],
}
