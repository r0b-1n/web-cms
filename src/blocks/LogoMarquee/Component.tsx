import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type Props = {
  grayscale?: boolean | null
  speed?: ('slow' | 'normal' | 'fast') | null
  logos: Array<{
    media: MediaType | number | null
    name?: string | null
    id?: string | null
  }>
  disableInnerContainer?: boolean
  locale?: string
}

const SPEED_DURATIONS: Record<'slow' | 'normal' | 'fast', string> = {
  slow: '60s',
  normal: '40s',
  fast: '25s',
}

export const LogoMarqueeBlock: React.FC<Props> = ({ grayscale, speed, logos }) => {
  const duration = SPEED_DURATIONS[speed || 'normal']

  const logoList = (logos || []).map((logo, i) => {
    if (!logo.media || typeof logo.media !== 'object') return null

    return (
      <div
        key={logo.id || i}
        className="h-10 md:h-12 w-auto shrink-0"
        title={logo.name || undefined}
      >
        <Media
          imgClassName={cn('h-full w-auto object-contain', grayscale && 'grayscale opacity-70')}
          resource={logo.media}
        />
      </div>
    )
  })

  return (
    <div
      className="marquee overflow-hidden"
      style={{ '--marquee-duration': duration } as React.CSSProperties}
    >
      <div className="marquee-track flex w-max items-center gap-12">
        {logoList}
        {/* Duplicate list for the seamless CSS loop — hidden from assistive tech.
            Reduced-motion CSS in globals.css hides this copy entirely. */}
        <div aria-hidden="true" className="flex items-center gap-12">
          {logoList}
        </div>
      </div>
    </div>
  )
}
