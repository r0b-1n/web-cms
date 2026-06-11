import React from 'react'

import type { ProgressBlock as ProgressBlockProps } from '@/payload-types'

import { ProgressClient } from './Component.client'

export const ProgressBlock: React.FC<ProgressBlockProps> = ({ items }) => {
  return <ProgressClient items={items ?? []} />
}
