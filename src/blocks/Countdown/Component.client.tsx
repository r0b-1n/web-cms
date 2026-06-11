'use client'

import React, { useEffect, useState } from 'react'

import { dictionary } from '@/i18n/dictionary'
import { defaultLocale, isLocale } from '@/i18n/locales'

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(targetDate: string): TimeLeft | null {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

type Props = {
  heading?: string | null
  targetDate: string | null
  expiredText?: string | null
  locale?: string
}

export const CountdownBlockClient: React.FC<Props> = (props) => {
  const { heading, targetDate, expiredText, locale } = props

  const t = dictionary[isLocale(locale) ? locale : defaultLocale]

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!targetDate) return

    setTimeLeft(calcTimeLeft(targetDate))

    const id = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetDate))
    }, 1000)

    return () => clearInterval(id)
  }, [targetDate])

  if (!mounted || !targetDate) return null

  const resolvedExpiredText =
    expiredText && expiredText.trim() !== '' ? expiredText : 'Die Aktion ist beendet.'

  if (timeLeft === null) {
    return (
      <div>
        {heading && <h2 className="mb-4 text-2xl font-semibold">{heading}</h2>}
        <p>{resolvedExpiredText}</p>
      </div>
    )
  }

  const tiles: { value: number; label: string }[] = [
    { value: timeLeft.days, label: t.countdownDays },
    { value: timeLeft.hours, label: t.countdownHours },
    { value: timeLeft.minutes, label: t.countdownMinutes },
    { value: timeLeft.seconds, label: t.countdownSeconds },
  ]

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-semibold">{heading}</h2>}
      <div className="flex flex-wrap gap-4">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-[4.5rem] flex-col items-center rounded-lg border bg-card p-4"
          >
            <span
              suppressHydrationWarning
              className="text-4xl font-bold tabular-nums leading-none"
            >
              {String(tile.value).padStart(2, '0')}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">{tile.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
