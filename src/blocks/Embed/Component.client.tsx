'use client'

import { Play } from 'lucide-react'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/utilities/ui'
import { dictionary } from '@/i18n/dictionary'
import { defaultLocale, isLocale } from '@/i18n/locales'
import { useConsent } from '@/consent/ConsentProvider'

type Props = {
  aspectClass: string
  kind: 'youtube' | 'vimeo' | 'maps' | 'generic'
  locale?: string
  providerName: string
  src: string
  title: string
}

export const EmbedFacade: React.FC<Props> = ({
  aspectClass,
  kind,
  locale: rawLocale,
  providerName,
  src,
  title,
}) => {
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale
  const t = dictionary[locale]
  const { consent, initialized, setConsent } = useConsent()

  const [loadedByClick, setLoadedByClick] = useState(false)
  const [rememberChoice, setRememberChoice] = useState(false)

  const showIframe = loadedByClick || (initialized && consent?.media === true)

  if (showIframe) {
    return (
      <div className={cn(aspectClass, 'overflow-hidden rounded-lg border border-border')}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full"
          {...(kind === 'generic' ? { sandbox: 'allow-scripts allow-same-origin' } : {})}
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        aspectClass,
        'flex flex-col items-center justify-center gap-4 overflow-hidden rounded-lg border border-border bg-muted p-6 text-center',
      )}
    >
      <Play aria-hidden="true" className="h-10 w-10 text-muted-foreground" />
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t.embedHint(providerName)}</p>
      </div>
      <Button
        onClick={() => {
          setLoadedByClick(true)
          if (rememberChoice) {
            setConsent({
              media: true,
              statistics: consent?.statistics ?? false,
            })
          }
        }}
        variant="default"
      >
        {t.embedLoadButton}
      </Button>
      <label className="flex items-center gap-2 text-xs text-muted-foreground">
        <Checkbox
          checked={rememberChoice}
          onCheckedChange={(checked) => setRememberChoice(checked === true)}
        />
        {t.embedAlways}
      </label>
    </div>
  )
}
