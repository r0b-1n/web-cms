import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type Props = {
  columns?: '2' | '3' | '4' | null
  images: Array<{
    media: MediaType | number | null
    id?: string | null
  }>
  disableInnerContainer?: boolean
  locale?: string
}

const columnClasses: Record<'2' | '3' | '4', string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
}

export const GalleryBlock: React.FC<Props> = ({ columns, images }) => {
  return (
    <div className={cn('grid gap-4 grid-cols-2', columnClasses[columns || '3'])}>
      {(images || []).map((item, i) => {
        if (!item.media || typeof item.media !== 'object') return null

        return (
          <Media
            key={item.id || i}
            imgClassName="rounded-lg border border-border w-full h-full object-cover"
            resource={item.media}
          />
        )
      })}
    </div>
  )
}
