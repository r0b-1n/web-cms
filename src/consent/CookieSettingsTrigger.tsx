'use client'

import React from 'react'

import { dictionary } from '@/i18n/dictionary'
import { useLocale } from '@/i18n/useLocale'
import { CONSENT_OPEN_EVENT } from './types'

/** Footer link that reopens the consent banner (revocation must be as easy as consent). */
export const CookieSettingsTrigger: React.FC<{ className?: string }> = ({ className }) => {
  const locale = useLocale()

  return (
    <button
      className={className}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      type="button"
    >
      {dictionary[locale].consentSettingsLink}
    </button>
  )
}
