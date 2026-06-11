import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const LogoMarquee: Block = {
  slug: 'logoMarquee',
  interfaceName: 'LogoMarqueeBlock',
  fields: [
    {
      name: 'grayscale',
      type: 'checkbox',
      defaultValue: true,
      label: { de: 'Logos in Graustufen', en: 'Logos in grayscale' },
    },
    {
      name: 'speed',
      type: 'select',
      defaultValue: 'normal',
      label: { de: 'Geschwindigkeit', en: 'Speed' },
      options: [
        { label: { de: 'Langsam', en: 'Slow' }, value: 'slow' },
        { label: { de: 'Normal', en: 'Normal' }, value: 'normal' },
        { label: { de: 'Schnell', en: 'Fast' }, value: 'fast' },
      ],
    },
    {
      name: 'logos',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Logos', en: 'Logos' },
      labels: {
        singular: { de: 'Logo', en: 'Logo' },
        plural: { de: 'Logos', en: 'Logos' },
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
          label: { de: 'Logo', en: 'Logo' },
        },
        {
          name: 'name',
          type: 'text',
          label: { de: 'Name (für Barrierefreiheit)', en: 'Name (for accessibility)' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Logo-Laufband', en: 'Logo Marquee' },
    plural: { de: 'Logo-Laufbänder', en: 'Logo Marquees' },
  },
}
