import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type Props = {
  grayscale?: boolean | null
  logos: Array<{
    media: MediaType | number | null
    name?: string | null
    id?: string | null
  }>
  disableInnerContainer?: boolean
  locale?: string
}

export const LogosBlock: React.FC<Props> = ({ grayscale, logos }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
      {(logos || []).map((logo, i) => {
        if (!logo.media || typeof logo.media !== 'object') return null

        return (
          <div key={logo.id || i} className="h-10 md:h-12 w-auto">
            <Media
              imgClassName={cn('h-full w-auto object-contain', grayscale && 'grayscale opacity-70')}
              resource={logo.media}
            />
          </div>
        )
      })}
    </div>
  )
}
