import React from 'react'

import type { Media as MediaType, Page, Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { CMSLink } from '@/components/Link'

import { SliderBlockClient } from './Component.client'

type LinkType = {
  type?: 'custom' | 'reference' | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  url?: string | null
  label?: string | null
  appearance?: 'default' | 'outline' | null
}

type SlideType = {
  media: MediaType | number | null
  heading?: string | null
  text?: string | null
  enableLink?: boolean | null
  link?: LinkType | null
  id?: string | null
}

type Props = {
  slides?: SlideType[] | null
  autoplay?: boolean | null
  interval?: number | null
  disableInnerContainer?: boolean
  locale?: string
}

export const SliderBlock: React.FC<Props> = (props) => {
  const { slides, autoplay, interval, locale } = props

  const renderedSlides = (slides || []).map((slide, index) => {
    const { media, heading, text, enableLink, link } = slide
    const hasCaption = Boolean(heading || text || (enableLink && link))

    return (
      <div
        className="relative aspect-[16/7] md:aspect-[21/9] w-full overflow-hidden rounded-lg"
        key={index}
      >
        {media && <Media fill imgClassName="h-full w-full object-cover" resource={media} />}
        {hasCaption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
            {heading && <h3 className="text-xl font-semibold">{heading}</h3>}
            {text && <p className="text-sm opacity-90">{text}</p>}
            {enableLink && link && (
              <div className="mt-2">
                <CMSLink {...link} />
              </div>
            )}
          </div>
        )}
      </div>
    )
  })

  if (renderedSlides.length === 0) return null

  return (
    <SliderBlockClient
      slides={renderedSlides}
      autoplay={Boolean(autoplay)}
      intervalMs={(interval ?? 5) * 1000}
      locale={locale}
    />
  )
}
