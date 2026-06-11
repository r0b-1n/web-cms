import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const Team: Block = {
  slug: 'team',
  interfaceName: 'TeamBlock',
  fields: [
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      label: { de: 'Spalten', en: 'Columns' },
      options: [
        {
          label: { de: '2', en: '2' },
          value: '2',
        },
        {
          label: { de: '3', en: '3' },
          value: '3',
        },
        {
          label: { de: '4', en: '4' },
          value: '4',
        },
      ],
    },
    {
      name: 'members',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Mitglieder', en: 'Members' },
      labels: {
        singular: { de: 'Mitglied', en: 'Member' },
        plural: { de: 'Mitglieder', en: 'Members' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          label: { de: 'Foto', en: 'Photo' },
        },
        {
          name: 'name',
          type: 'text',
          required: true,
          label: { de: 'Name', en: 'Name' },
        },
        {
          name: 'role',
          type: 'text',
          label: { de: 'Position', en: 'Role' },
        },
        {
          name: 'email',
          type: 'email',
          label: { de: 'E-Mail', en: 'Email' },
        },
        {
          name: 'linkedin',
          type: 'text',
          label: { de: 'LinkedIn-URL', en: 'LinkedIn URL' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Team', en: 'Team' },
    plural: { de: 'Teams', en: 'Teams' },
  },
}
