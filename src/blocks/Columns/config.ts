import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'
import { nestedBlocks } from '../nestedBlocks'

export const Columns: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  fields: [
    {
      name: 'ratio',
      type: 'select',
      defaultValue: '50-50',
      label: { de: 'Spaltenverhältnis', en: 'Column ratio' },
      options: [
        { label: { de: '50 / 50', en: '50 / 50' }, value: '50-50' },
        { label: { de: '33 / 67', en: '33 / 67' }, value: '33-67' },
        { label: { de: '67 / 33', en: '67 / 33' }, value: '67-33' },
      ],
    },
    {
      name: 'verticalAlign',
      type: 'select',
      defaultValue: 'top',
      label: { de: 'Vertikale Ausrichtung', en: 'Vertical alignment' },
      options: [
        { label: { de: 'Oben', en: 'Top' }, value: 'top' },
        { label: { de: 'Mittig', en: 'Center' }, value: 'center' },
        { label: { de: 'Unten', en: 'Bottom' }, value: 'bottom' },
      ],
    },
    {
      name: 'columnOne',
      type: 'blocks',
      blocks: nestedBlocks,
      label: { de: 'Linke Spalte', en: 'Left column' },
      labels: {
        singular: { de: 'Block', en: 'Block' },
        plural: { de: 'Blöcke', en: 'Blocks' },
      },
      admin: {
        initCollapsed: true,
      },
    },
    {
      name: 'columnTwo',
      type: 'blocks',
      blocks: nestedBlocks,
      label: { de: 'Rechte Spalte', en: 'Right column' },
      labels: {
        singular: { de: 'Block', en: 'Block' },
        plural: { de: 'Blöcke', en: 'Blocks' },
      },
      admin: {
        initCollapsed: true,
      },
    },
    blockSettings,
  ],
  labels: {
    singular: { de: 'Zwei Spalten', en: 'Two columns' },
    plural: { de: 'Zwei Spalten', en: 'Two columns' },
  },
}
