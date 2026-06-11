import React from 'react'

import { resolveEmbed } from './providers'
import { EmbedFacade } from './Component.client'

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

const PROVIDER_NAMES: Record<string, string> = {
  youtube: 'YouTube',
  vimeo: 'Vimeo',
  maps: 'Google Maps',
  generic: 'einen externen Anbieter',
}

export const EmbedBlock: React.FC<Props> = ({ url, title, aspectRatio, locale }) => {
  const resolved = resolveEmbed(url)

  if (!resolved) {
    return (
      <p className="rounded-lg border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
        Dieser Link wird nicht unterstützt.
      </p>
    )
  }

  const aspectClass = ASPECT_CLASSES[aspectRatio || '16-9']

  // GDPR two-click facade: the iframe (and therefore any request to the
  // provider) only loads after explicit consent — either per click or via
  // the "external media" category in the consent banner.
  return (
    <EmbedFacade
      aspectClass={aspectClass}
      kind={resolved.kind}
      locale={locale}
      providerName={PROVIDER_NAMES[resolved.kind] ?? PROVIDER_NAMES.generic}
      src={resolved.src}
      title={title}
    />
  )
}
