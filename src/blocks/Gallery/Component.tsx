import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'
import { LightboxGallery } from './Lightbox.client'

type Props = {
  columns?: '2' | '3' | '4' | null
  layout?: 'grid' | 'masonry' | null
  lightbox?: boolean | null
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

const masonryColumnClasses: Record<'2' | '3' | '4', string> = {
  '2': 'columns-2',
  '3': 'columns-2 md:columns-3',
  '4': 'columns-2 md:columns-4',
}

export const GalleryBlock: React.FC<Props> = ({ columns, layout, lightbox, images }) => {
  const col = columns || '3'
  const isMasonry = layout === 'masonry'

  const validImages = (images || []).filter(
    (item) => item.media && typeof item.media === 'object',
  ) as Array<{ media: MediaType; id?: string | null }>

  const renderedItems = validImages.map((item, i) => (
    <Media
      key={item.id || i}
      imgClassName="rounded-lg border border-border w-full h-full object-cover"
      resource={item.media}
    />
  ))

  if (isMasonry) {
    const wrapper = (
      <div className={cn(masonryColumnClasses[col], 'gap-4')}>
        {validImages.map((item, i) => (
          <div key={item.id || i} className="mb-4 break-inside-avoid">
            {renderedItems[i]}
          </div>
        ))}
      </div>
    )

    if (lightbox) {
      const lightboxImages = validImages.map((item) => ({
        url: (item.media as MediaType).url || '',
        alt: (item.media as MediaType).alt,
      }))
      return (
        <div className={cn(masonryColumnClasses[col], 'gap-4')}>
          <LightboxGallery images={lightboxImages}>
            {validImages.map((item, i) => (
              <div key={item.id || i} className="mb-4 break-inside-avoid">
                {renderedItems[i]}
              </div>
            ))}
          </LightboxGallery>
        </div>
      )
    }

    return wrapper
  }

  // grid layout
  if (lightbox) {
    const lightboxImages = validImages.map((item) => ({
      url: (item.media as MediaType).url || '',
      alt: (item.media as MediaType).alt,
    }))
    return (
      <div className={cn('grid gap-4 grid-cols-2', columnClasses[col])}>
        <LightboxGallery images={lightboxImages}>
          {renderedItems}
        </LightboxGallery>
      </div>
    )
  }

  return (
    <div className={cn('grid gap-4 grid-cols-2', columnClasses[col])}>
      {renderedItems}
    </div>
  )
}
