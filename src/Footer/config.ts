import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { logGlobalChange } from '@/utilities/logActivity'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: { de: 'Footer', en: 'Footer' },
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
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter, logGlobalChange('footer')],
  },
}
