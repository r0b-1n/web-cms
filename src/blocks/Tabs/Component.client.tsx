'use client'

import React from 'react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type Props = {
  tabs: {
    label: string
    content: React.ReactNode
  }[]
}

export const TabsBlockClient: React.FC<Props> = ({ tabs }) => {
  return (
    <Tabs defaultValue="tab-0">
      <TabsList>
        {tabs.map((tab, index) => (
          <TabsTrigger key={index} value={`tab-${index}`}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab, index) => (
        <TabsContent key={index} value={`tab-${index}`}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}
