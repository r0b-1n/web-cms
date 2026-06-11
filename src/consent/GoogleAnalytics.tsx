'use client'

import { useEffect } from 'react'

import { useConsent } from './ConsentProvider'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Loads Google Analytics ONLY after the visitor opted in to statistics
 * (Consent Mode v2: defaults are denied before any script loads).
 * Revoking consent updates the consent state immediately; the _ga cookies
 * expire on their own — mention this in the privacy policy.
 */
export const GoogleAnalytics: React.FC<{ measurementId: string }> = ({ measurementId }) => {
  const { consent } = useConsent()
  const granted = consent?.statistics === true

  useEffect(() => {
    if (!measurementId) return

    window.dataLayer = window.dataLayer || []
    window.gtag =
      window.gtag ||
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args)
      }

    if (!granted) {
      // Consent Mode v2 defaults — nothing is sent, no script is loaded
      window.gtag('consent', 'default', {
        ad_personalization: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        analytics_storage: 'denied',
      })
      // If GA was loaded earlier in this session, stop further processing
      window.gtag('consent', 'update', { analytics_storage: 'denied' })
      return
    }

    window.gtag('consent', 'update', { analytics_storage: 'granted' })

    const id = 'ga-gtag'
    if (!document.getElementById(id)) {
      const script = document.createElement('script')
      script.async = true
      script.id = id
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
      document.head.appendChild(script)

      window.gtag('js', new Date())
      window.gtag('config', measurementId, { anonymize_ip: true })
    }
  }, [granted, measurementId])

  return null
}
