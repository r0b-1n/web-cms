import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { isAdmin, isAdminFieldLevel, isAdminOrSelf } from '../../access/isAdmin'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: { de: 'Benutzer', en: 'User' },
    plural: { de: 'Benutzer', en: 'Users' },
  },
  access: {
    admin: authenticated,
    create: isAdmin,
    delete: isAdmin,
    read: authenticated,
    update: isAdminOrSelf,
  },
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: { de: 'Name', en: 'Name' },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      label: { de: 'Rolle', en: 'Role' },
      options: [
        { label: { de: 'Administrator (Entwicklung)', en: 'Admin' }, value: 'admin' },
        { label: { de: 'Redakteur (Marketing)', en: 'Editor' }, value: 'editor' },
      ],
      access: {
        // Only admins may assign roles
        create: isAdminFieldLevel,
        update: isAdminFieldLevel,
      },
      hooks: {
        beforeChange: [
          // The very first registered user becomes admin automatically
          async ({ operation, req, value }) => {
            if (operation === 'create' && !req.user) {
              const { totalDocs } = await req.payload.count({
                collection: 'users',
                overrideAccess: true,
              })
              if (totalDocs === 0) return 'admin'
            }
            return value
          },
        ],
      },
    },
  ],
  timestamps: true,
}
