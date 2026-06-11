import type { Field } from 'payload'

import {
  animationTokens,
  colorTokens,
  gradientTokens,
  overlayTokens,
  spacingTokens,
  textAlignTokens,
  widthTokens,
} from '@/design/tokens'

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
      name: 'backgroundType',
      type: 'select',
      defaultValue: 'color',
      label: { de: 'Hintergrund-Art', en: 'Background type' },
      options: [
        { label: { de: 'Farbe', en: 'Color' }, value: 'color' },
        { label: { de: 'Farbverlauf', en: 'Gradient' }, value: 'gradient' },
        { label: { de: 'Bild', en: 'Image' }, value: 'image' },
      ],
    },
    {
      name: 'background',
      type: 'select',
      defaultValue: 'default',
      label: { de: 'Hintergrundfarbe', en: 'Background color' },
      options: colorTokens.map((token) => ({ label: token.label, value: token.value })),
      admin: {
        condition: (_data, siblingData) => (siblingData?.backgroundType ?? 'color') === 'color',
      },
    },
    {
      name: 'gradient',
      type: 'select',
      defaultValue: 'primary',
      label: { de: 'Farbverlauf', en: 'Gradient' },
      options: gradientTokens.map((token) => ({ label: token.label, value: token.value })),
      admin: {
        condition: (_data, siblingData) => siblingData?.backgroundType === 'gradient',
      },
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: { de: 'Hintergrundbild', en: 'Background image' },
      admin: {
        condition: (_data, siblingData) => siblingData?.backgroundType === 'image',
      },
    },
    {
      name: 'overlay',
      type: 'select',
      defaultValue: 'medium',
      label: { de: 'Abdunkelung', en: 'Overlay' },
      options: overlayTokens.map((token) => ({ label: token.label, value: token.value })),
      admin: {
        condition: (_data, siblingData) => siblingData?.backgroundType === 'image',
        description: {
          de: 'Abdunkelung des Bildes für bessere Lesbarkeit des Textes',
          en: 'Darkens the image for better text readability',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'spacingTop',
          type: 'select',
          defaultValue: 'normal',
          label: { de: 'Abstand oben', en: 'Spacing top' },
          options: spacingTokens.map((token) => ({ label: token.label, value: token.value })),
        },
        {
          name: 'spacingBottom',
          type: 'select',
          defaultValue: 'normal',
          label: { de: 'Abstand unten', en: 'Spacing bottom' },
          options: spacingTokens.map((token) => ({ label: token.label, value: token.value })),
        },
      ],
    },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'normal',
      label: { de: 'Inhaltsbreite', en: 'Content width' },
      options: widthTokens.map((token) => ({ label: token.label, value: token.value })),
    },
    {
      name: 'textAlign',
      type: 'select',
      defaultValue: 'left',
      label: { de: 'Textausrichtung', en: 'Text alignment' },
      options: textAlignTokens.map((token) => ({ label: token.label, value: token.value })),
    },
    {
      name: 'animation',
      type: 'select',
      defaultValue: 'none',
      label: { de: 'Animation beim Scrollen', en: 'Scroll animation' },
      options: animationTokens.map((token) => ({ label: token.label, value: token.value })),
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
