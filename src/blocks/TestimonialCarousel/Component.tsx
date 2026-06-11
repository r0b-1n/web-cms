import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'

import { TestimonialCarouselBlockClient } from './Component.client'

type QuoteItem = {
  quote: string
  name: string
  position?: string | null
  photo?: MediaType | number | null
  id?: string | null
}

type Props = {
  quotes?: QuoteItem[] | null
  locale?: string
}

export const TestimonialCarouselBlock: React.FC<Props> = ({ quotes, locale }) => {
  const items = quotes || []

  const renderedSlides = items.map((item, index) => {
    const { quote, name, position, photo } = item

    return (
      <figure key={index} className="mx-auto max-w-3xl px-8 text-center">
        <blockquote className="text-xl md:text-2xl font-medium leading-relaxed">
          „{quote}"
        </blockquote>
        <figcaption className="mt-6 flex flex-col items-center gap-3">
          {photo && typeof photo === 'object' && (
            <div className="h-12 w-12 overflow-hidden rounded-full">
              <Media imgClassName="h-full w-full object-cover" resource={photo} />
            </div>
          )}
          <div>
            <p className="font-medium">{name}</p>
            {position && <p className="text-sm text-muted-foreground">{position}</p>}
          </div>
        </figcaption>
      </figure>
    )
  })

  if (renderedSlides.length === 0) return null

  return <TestimonialCarouselBlockClient slides={renderedSlides} locale={locale} />
}
