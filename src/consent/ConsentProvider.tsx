'use client'

import React, { createContext, use, useCallback, useEffect, useState } from 'react'

import {
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  readStoredConsent,
  type ConsentState,
} from './types'

type ConsentContextType = {
  /** null = visitor has not decided yet (banner shows) */
  consent: ConsentState | null
  /** true once localStorage was read on the client (avoids hydration mismatch) */
  initialized: boolean
  openSettings: () => void
  setConsent: (value: { media: boolean; statistics: boolean }) => void
  settingsOpen: boolean
  closeSettings: () => void
}

const ConsentContext = createContext<ConsentContextType>({
  consent: null,
  initialized: false,
  openSettings: () => null,
  setConsent: () => null,
  settingsOpen: false,
  closeSettings: () => null,
})

export const useConsent = (): ConsentContextType => use(ConsentContext)

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsentState] = useState<ConsentState | null>(null)
  const [initialized, setInitialized] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    setConsentState(readStoredConsent())
    setInitialized(true)

    const onOpen = () => setSettingsOpen(true)
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen)
  }, [])

  const setConsent = useCallback((value: { media: boolean; statistics: boolean }) => {
    const next: ConsentState = { ...value, decidedAt: new Date().toISOString() }
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // storage unavailable (private mode) — keep in-memory consent for this visit
    }
    setConsentState(next)
    setSettingsOpen(false)
  }, [])

  const openSettings = useCallback(() => setSettingsOpen(true), [])
  const closeSettings = useCallback(() => setSettingsOpen(false), [])

  return (
    <ConsentContext
      value={{ consent, initialized, openSettings, setConsent, settingsOpen, closeSettings }}
    >
      {children}
    </ConsentContext>
  )
}
