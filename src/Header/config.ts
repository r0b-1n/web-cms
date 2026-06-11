import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { logGlobalChange } from '@/utilities/logActivity'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  label: { de: 'Navigation (Header)', en: 'Header' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      localized: true,
      label: { de: 'Menüpunkte', en: 'Nav Items' },
      labels: {
        singular: { de: 'Menüpunkt', en: 'Nav Item' },
        plural: { de: 'Menüpunkte', en: 'Nav Items' },
      },
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader, logGlobalChange('header')],
  },
}
