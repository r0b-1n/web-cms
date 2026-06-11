import type { Block } from 'payload'

import { isAdminFieldLevel } from '@/access/isAdmin'
import { blockSettings } from '@/fields/blockSettings'

export const CustomHtml: Block = {
  slug: 'customHtml',
  interfaceName: 'CustomHtmlBlock',
  fields: [
    {
      name: 'html',
      type: 'code',
      label: { de: 'HTML', en: 'HTML' },
      admin: {
        language: 'html',
        description: {
          de: 'Achtung: HTML wird ungefiltert ausgegeben. Nur für Administratoren bearbeitbar — eingebettete Skripte können Seite und Besucherdaten gefährden.',
          en: 'Caution: rendered unfiltered. Admin-editable only.',
        },
      },
      access: {
        create: isAdminFieldLevel,
        update: isAdminFieldLevel,
      },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Eigenes HTML (nur Admin)', en: 'Custom HTML (admin only)' },
    plural: { de: 'Eigenes HTML (nur Admin)', en: 'Custom HTML (admin only)' },
  },
}
