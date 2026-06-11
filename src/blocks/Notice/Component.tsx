import React from 'react'

import type { Page, Post } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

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

type Props = {
  tone?: 'info' | 'success' | 'warning' | null
  icon?: string | null
  text: string
  enableLink?: boolean | null
  link?: LinkType | null
  disableInnerContainer?: boolean
  locale?: string
}

const toneClasses: Record<'info' | 'success' | 'warning', string> = {
  info: 'bg-secondary text-secondary-foreground',
  success: 'bg-success text-foreground',
  warning: 'bg-warning text-foreground',
}

export const NoticeBlock: React.FC<Props> = (props) => {
  const { tone, icon, text, enableLink, link } = props

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-lg px-4 py-3 text-sm',
        toneClasses[tone ?? 'info'],
      )}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{text}</span>
      {enableLink && link && (
        <CMSLink {...link} appearance="inline" className="font-medium underline underline-offset-4" />
      )}
    </div>
  )
}
