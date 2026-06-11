import React from 'react'

import { Check } from 'lucide-react'

import type { Page, Post } from '@/payload-types'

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

type PlanType = {
  name: string
  price: string
  period?: string | null
  features?: { feature: string; id?: string | null }[] | null
  highlight?: boolean | null
  enableLink?: boolean | null
  link?: LinkType | null
  id?: string | null
}

type Props = {
  plans?: PlanType[] | null
  cardStyle?: CardStyleToken | null
  disableInnerContainer?: boolean
  locale?: string
}

export const PricingBlock: React.FC<Props> = (props) => {
  const { plans, cardStyle } = props

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
      {(plans || []).map((plan, index) => {
        const { name, price, period, features, highlight, enableLink, link } = plan

        return (
          <div
            className={cn(
              cardStyleClasses[cardStyle ?? 'default'],
              'flex flex-col p-6',
              highlight && 'ring-2 ring-primary relative',
            )}
            key={index}
          >
            {highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs text-primary-foreground">
                Empfohlen
              </span>
            )}
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="mt-4">
              <span className="text-3xl font-bold">{price}</span>
              {period && <span className="ml-1 text-sm text-muted-foreground">{period}</span>}
            </p>
            {features && features.length > 0 && (
              <ul className="mt-6 space-y-2 text-sm">
                {features.map((item, featureIndex) => (
                  <li className="flex items-start gap-2" key={featureIndex}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item.feature}</span>
                  </li>
                ))}
              </ul>
            )}
            {enableLink && link && (
              <div className="mt-auto pt-6">
                <CMSLink {...link} className="w-full" />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
