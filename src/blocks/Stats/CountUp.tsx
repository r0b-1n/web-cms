'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'

type Props = {
  value: number
  suffix?: string | null
  locale?: string
}

const DURATION = 1200

export const CountUp: React.FC<Props> = ({ value, suffix, locale }) => {
  const formatter = useMemo(() => new Intl.NumberFormat(locale ?? 'de'), [locale])

  // SSR / initial render shows the final value so the block is correct without JS.
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = ref.current
    if (!el) return

    let raf = 0

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()

        const start = performance.now()

        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1)
          const eased = 1 - Math.pow(1 - t, 3)

          if (t < 1) {
            setDisplay(Math.round(value * eased))
            raf = requestAnimationFrame(tick)
          } else {
            setDisplay(value)
          }
        }

        setDisplay(0)
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <span ref={ref}>
      {formatter.format(display)}
      {suffix}
    </span>
  )
}
