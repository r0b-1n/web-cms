'use client'

import { X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

export type PopupData = {
  id: number | string
  heading?: string | null
  content?: unknown
  links?: { link: Record<string, unknown> }[] | null
  trigger?: 'delay' | 'scroll' | 'exit' | null
  delaySeconds?: number | null
  scrollPercent?: number | null
  frequency?: 'session' | 'day' | 'always' | null
  showOn?: 'all' | 'include' | null
  pagePaths?: string[]
}

const dismissKey = (id: PopupData['id']) => `popup-${id}-dismissed`

function isDismissed(popup: PopupData): boolean {
  try {
    if (popup.frequency === 'always') return false
    if (popup.frequency === 'day') {
      const at = window.localStorage.getItem(dismissKey(popup.id))
      return at ? Date.now() - Number(at) < 24 * 60 * 60 * 1000 : false
    }
    return window.sessionStorage.getItem(dismissKey(popup.id)) === '1'
  } catch {
    return false
  }
}

function markDismissed(popup: PopupData): void {
  try {
    if (popup.frequency === 'day') {
      window.localStorage.setItem(dismissKey(popup.id), String(Date.now()))
    } else {
      window.sessionStorage.setItem(dismissKey(popup.id), '1')
    }
  } catch {
    // storage unavailable — popup just reappears next page view
  }
}

/** Shows at most one active popup per page view, trigger-based. */
export const PopupRenderer: React.FC<{ locale: string; popups: PopupData[] }> = ({
  locale,
  popups,
}) => {
  const pathname = usePathname()
  const [active, setActive] = useState<PopupData | null>(null)

  useEffect(() => {
    const candidate = popups.find((popup) => {
      if (isDismissed(popup)) return false
      if (popup.showOn === 'include') {
        const localized = (popup.pagePaths ?? []).map((p) => `/${locale}${p === '/home' ? '' : p}`)
        return localized.includes(pathname)
      }
      return true
    })
    if (!candidate) return

    let cleanup = () => {}

    const show = () => setActive(candidate)

    if (candidate.trigger === 'scroll') {
      const threshold = (candidate.scrollPercent ?? 50) / 100
      const onScroll = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight
        if (total <= 0 || window.scrollY / total >= threshold) {
          show()
          window.removeEventListener('scroll', onScroll)
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      cleanup = () => window.removeEventListener('scroll', onScroll)
    } else if (candidate.trigger === 'exit') {
      const onLeave = (e: MouseEvent) => {
        if (e.clientY <= 0) {
          show()
          document.removeEventListener('mouseleave', onLeave)
        }
      }
      document.addEventListener('mouseleave', onLeave)
      cleanup = () => document.removeEventListener('mouseleave', onLeave)
    } else {
      const t = setTimeout(show, (candidate.delaySeconds ?? 5) * 1000)
      cleanup = () => clearTimeout(t)
    }

    return cleanup
  }, [popups, pathname, locale])

  const close = React.useCallback(() => {
    setActive((current) => {
      if (current) markDismissed(current)
      return null
    })
  }, [])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, close])

  if (!active) return null

  return (
    <div
      aria-label={active.heading ?? 'Hinweis'}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      role="dialog"
    >
      <div className="relative w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-xl">
        <button
          aria-label="Schließen"
          className="absolute right-3 top-3 rounded-full p-1 hover:bg-muted"
          onClick={close}
          type="button"
        >
          <X className="h-5 w-5" />
        </button>
        {active.heading && <h2 className="mb-3 pr-8 text-lg font-semibold">{active.heading}</h2>}
        {active.content ? (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <RichText data={active.content as any} enableGutter={false} />
        ) : null}
        {!!active.links?.length && (
          <div className="mt-4 flex gap-3">
            {active.links.map(({ link }, i) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <CMSLink key={i} {...(link as any)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
