import React from 'react'

import { cn } from '@/utilities/ui'

import { resolveEmbed } from './providers'

type Props = {
  url: string
  title: string
  aspectRatio?: ('16-9' | '4-3' | '1-1') | null
  disableInnerContainer?: boolean
  locale?: string
}

const ASPECT_CLASSES: Record<'16-9' | '4-3' | '1-1', string> = {
  '16-9': 'aspect-video',
  '4-3': 'aspect-[4/3]',
  '1-1': 'aspect-square',
}

// TODO (backlog): click-to-consent facade — render a static preview and only
// load the iframe after explicit user consent.
export const EmbedBlock: React.FC<Props> = ({ url, title, aspectRatio }) => {
  const resolved = resolveEmbed(url)

  if (!resolved) {
    return (
      <p className="rounded-lg border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
        Dieser Link wird nicht unterstützt.
      </p>
    )
  }

  const aspectClass = ASPECT_CLASSES[aspectRatio || '16-9']

  return (
    <div className={cn(aspectClass, 'overflow-hidden rounded-lg border border-border')}>
      <iframe
        src={resolved.src}
        title={title}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full"
        {...(resolved.kind === 'generic' ? { sandbox: 'allow-scripts allow-same-origin' } : {})}
      />
    </div>
  )
}
