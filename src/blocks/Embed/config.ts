import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Embed: Block = {
  slug: 'embed',
  interfaceName: 'EmbedBlock',
  fields: [
    {
      name: 'url',
      type: 'text',
      required: true,
      label: { de: 'Link', en: 'Link' },
      admin: {
        description: {
          de: 'YouTube-, Vimeo- oder Google-Maps-Einbettungslink. Maps: Teilen → "Karte einbetten" → Link aus src kopieren.',
          en: 'YouTube, Vimeo or Google Maps embed link. Maps: Share → "Embed a map" → copy the link from src.',
        },
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: { de: 'Titel (für Screenreader)', en: 'Title (for screen readers)' },
      admin: {
        description: {
          de: 'Kurz beschreiben, was eingebettet ist, z.B. "Imagefilm"',
          en: 'Briefly describe what is embedded, e.g. "Brand video"',
        },
      },
    },
    {
      name: 'aspectRatio',
      type: 'select',
      defaultValue: '16-9',
      label: { de: 'Seitenverhältnis', en: 'Aspect ratio' },
      options: [
        { label: '16:9', value: '16-9' },
        { label: '4:3', value: '4-3' },
        { label: '1:1', value: '1-1' },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Embed (Video / Karte)', en: 'Embed (Video / Map)' },
    plural: { de: 'Embeds (Video / Karte)', en: 'Embeds (Video / Map)' },
  },
}
