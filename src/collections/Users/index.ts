import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { isAdmin, isAdminFieldLevel, isAdminOrSelf } from '../../access/isAdmin'
import { logActivity, logChange, logDelete } from '../../utilities/logActivity'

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
  hooks: {
    afterChange: [logChange('users', 'email')],
    afterDelete: [logDelete('users', 'email')],
    afterLogin: [
      async ({ req, user }) => {
        req.user = user
        await logActivity(req, {
          action: 'login',
          collectionSlug: 'users',
          docId: user?.id,
          docTitle: user?.email,
        })
        return user
      },
    ],
  },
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
