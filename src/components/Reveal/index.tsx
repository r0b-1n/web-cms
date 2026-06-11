'use client'

import React, { useEffect, useRef } from 'react'

import { cn } from '@/utilities/ui'

/**
 * Scroll-into-view reveal. Adds `is-revealed` once the element enters the
 * viewport. The hiding CSS lives in globals.css and only applies under
 * `prefers-reduced-motion: no-preference`, so reduced-motion users (and a
 * <noscript> fallback) never see hidden content.
 */
export const Reveal: React.FC<{
  animation: 'fade' | 'slideUp'
  children: React.ReactNode
  className?: string
}> = ({ animation, children, className }) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed')
            observer.disconnect()
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={cn(animation === 'fade' ? 'reveal-fade' : 'reveal-slide-up', className)}
      ref={ref}
    >
      {children}
    </div>
  )
}
