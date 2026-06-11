'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { dictionary } from '@/i18n/dictionary'
import { useLocale } from '@/i18n/useLocale'
import { useConsent } from './ConsentProvider'

/**
 * Self-built consent banner (no external CMP). Legally relevant details:
 * equal-weight choices, granular per-category opt-in, reopenable via the
 * footer "Cookie-Einstellungen" trigger, no tracking before opt-in.
 */
export const ConsentBanner: React.FC<{ privacyHref?: string | null }> = ({ privacyHref }) => {
  const locale = useLocale()
  const t = dictionary[locale]
  const { consent, initialized, setConsent, settingsOpen, closeSettings } = useConsent()

  const [showDetails, setShowDetails] = useState(false)
  const [statistics, setStatistics] = useState(consent?.statistics ?? false)
  const [media, setMedia] = useState(consent?.media ?? false)

  const open = initialized && (consent === null || settingsOpen)
  if (!open) return null

  const details = showDetails || settingsOpen

  return (
    <div
      aria-label={t.consentTitle}
      className="fixed inset-x-0 bottom-0 z-50 p-4"
      role="dialog"
    >
      <div className="container max-w-3xl rounded-xl border border-border bg-background p-6 shadow-xl">
        <h2 className="text-base font-semibold">{t.consentTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.consentText}{' '}
          {privacyHref && (
            <Link className="underline" href={privacyHref}>
              {t.consentPrivacyLink}
            </Link>
          )}
        </p>

        {details && (
          <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
            <label className="flex items-start gap-3">
              <Checkbox checked disabled className="mt-0.5" />
              <span>
                <span className="font-medium">{t.consentNecessary}</span>
                <span className="block text-muted-foreground">{t.consentNecessaryDesc}</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <Checkbox
                checked={statistics}
                className="mt-0.5"
                onCheckedChange={(checked) => setStatistics(checked === true)}
              />
              <span>
                <span className="font-medium">{t.consentStatistics}</span>
                <span className="block text-muted-foreground">{t.consentStatisticsDesc}</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <Checkbox
                checked={media}
                className="mt-0.5"
                onCheckedChange={(checked) => setMedia(checked === true)}
              />
              <span>
                <span className="font-medium">{t.consentMedia}</span>
                <span className="block text-muted-foreground">{t.consentMediaDesc}</span>
              </span>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={() => setConsent({ statistics: true, media: true })} variant="default">
            {t.consentAcceptAll}
          </Button>
          <Button
            onClick={() => setConsent({ statistics: false, media: false })}
            variant="default"
          >
            {t.consentNecessaryOnly}
          </Button>
          {details ? (
            <Button onClick={() => setConsent({ statistics, media })} variant="outline">
              {t.consentSave}
            </Button>
          ) : (
            <Button onClick={() => setShowDetails(true)} variant="outline">
              {t.consentSettings}
            </Button>
          )}
          {settingsOpen && consent !== null && (
            <Button onClick={closeSettings} variant="ghost">
              ✕
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
