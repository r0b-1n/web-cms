import React from 'react'

import type { Media as MediaType, Page, Post } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { Media } from '@/components/Media'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'
import { cardStyleClasses, type CardStyleToken } from '@/design/tokens'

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

type CardType = {
  image?: MediaType | number | null
  icon?: string | null
  title: string
  text?: string | null
  enableLink?: boolean | null
  link?: LinkType | null
  id?: string | null
}

type Props = {
  columns?: '2' | '3' | '4' | null
  cards?: CardType[] | null
  cardStyle?: CardStyleToken | null
  disableInnerContainer?: boolean
  locale?: string
}

const columnClasses: Record<'2' | '3' | '4', string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
}

export const CardsBlock: React.FC<Props> = (props) => {
  const { columns, cards, cardStyle } = props

  return (
    <div className={cn('grid gap-8 sm:grid-cols-2', columnClasses[columns || '3'])}>
      {(cards || []).map((card, index) => {
        const { image, icon, title, text, enableLink, link } = card

        return (
          <div
            className={cn(cardStyleClasses[cardStyle ?? 'default'], 'overflow-hidden', 'flex flex-col')}
            key={index}
          >
            {image && <Media imgClassName="w-full" resource={image} />}
            <div className="p-6 flex flex-col gap-3 grow">
              {!image && icon && <Icon className="h-8 w-8 text-primary" name={icon} />}
              <h3 className="text-xl font-semibold">{title}</h3>
              {text && <p className="text-muted-foreground">{text}</p>}
              {enableLink && link && (
                <div className="mt-auto pt-3">
                  <CMSLink {...link} />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
