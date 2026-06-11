import React from 'react'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import RichText from '@/components/RichText'

import { TabsBlockClient } from './Component.client'

type TabItem = {
  label: string
  content: DefaultTypedEditorState
  id?: string | null
}

type Props = {
  items?: TabItem[] | null
  disableInnerContainer?: boolean
  locale?: string
}

export const TabsBlock: React.FC<Props> = (props) => {
  const { items } = props

  const tabs = (items || []).map((item) => ({
    label: item.label,
    content: <RichText data={item.content} enableGutter={false} />,
  }))

  if (tabs.length === 0) return null

  return <TabsBlockClient tabs={tabs} />
}
