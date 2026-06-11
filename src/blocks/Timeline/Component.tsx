import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'

type ItemType = {
  title: string
  text?: string | null
  image?: MediaType | number | null
  id?: string | null
}

type Props = {
  numbered?: boolean | null
  items?: ItemType[] | null
  disableInnerContainer?: boolean
  locale?: string
}

export const TimelineBlock: React.FC<Props> = (props) => {
  const { numbered, items } = props

  return (
    <ol className="relative space-y-10 border-l border-border pl-8">
      {(items || []).map((item, index) => {
        const { title, text, image } = item

        return (
          <li className="relative" key={index}>
            <span
              className="absolute -left-8 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium"
              aria-hidden="true"
            >
              {numbered ? index + 1 : <span className="h-3 w-3 rounded-full bg-primary-foreground" />}
            </span>
            <h3 className="text-lg font-semibold">{title}</h3>
            {text && <p className="mt-2 text-muted-foreground">{text}</p>}
            {image && typeof image === 'object' && (
              <div className="mt-4 max-w-md overflow-hidden rounded-lg border border-border">
                <Media imgClassName="w-full" resource={image} />
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
