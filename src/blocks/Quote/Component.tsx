import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'

type Props = {
  quote: string
  author?: string | null
  role?: string | null
  photo?: MediaType | number | null
  disableInnerContainer?: boolean
  locale?: string
}

export const QuoteBlock: React.FC<Props> = ({ quote, author, role, photo }) => {
  return (
    <figure className="mx-auto max-w-3xl text-center">
      {photo && typeof photo === 'object' && (
        <div className="mx-auto mb-6 h-16 w-16 overflow-hidden rounded-full">
          <Media imgClassName="h-full w-full object-cover" resource={photo} />
        </div>
      )}
      <blockquote className="text-xl md:text-2xl font-medium leading-relaxed">
        „{quote}“
      </blockquote>
      {(author || role) && (
        <figcaption className="mt-6 text-sm text-muted-foreground">
          {[author, role].filter(Boolean).join(' · ')}
        </figcaption>
      )}
    </figure>
  )
}
