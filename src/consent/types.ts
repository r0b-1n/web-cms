/**
 * Consent categories:
 * - necessary: always on (session/preview cookies), not stored
 * - statistics: Google Analytics (gtag loads only after opt-in)
 * - media: external embeds (YouTube/Vimeo/Maps iframes)
 */
export type ConsentState = {
  decidedAt: string
  media: boolean
  statistics: boolean
}

export const CONSENT_STORAGE_KEY = 'cookie-consent'

/** Custom event used by the footer trigger to reopen the banner. */
export const CONSENT_OPEN_EVENT = 'consent:open'

export function readStoredConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentState>
    if (typeof parsed.statistics !== 'boolean' || typeof parsed.media !== 'boolean') return null
    return {
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : '',
      media: parsed.media,
      statistics: parsed.statistics,
    }
  } catch {
    return null
  }
}
