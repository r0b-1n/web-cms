'use client'

import React, { useEffect, useRef, useState } from 'react'

interface ProgressItem {
  label: string
  percent: number
}

interface ProgressClientProps {
  items: ProgressItem[]
}

const ProgressBar: React.FC<{ item: ProgressItem; animate: boolean }> = ({ item, animate }) => {
  const width = animate ? item.percent : 0

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 text-sm">
        <span>{item.label}</span>
        <span>{item.percent}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          role="progressbar"
          aria-valuenow={item.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={item.label}
          className="h-full rounded-full bg-primary motion-reduce:transition-none"
          style={{
            width: `${width}%`,
            transition: animate ? 'width 1s ease-out' : 'none',
          }}
        />
      </div>
    </div>
  )
}

export const ProgressClient: React.FC<ProgressClientProps> = ({ items }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimate(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAnimate(true)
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
    <div ref={ref}>
      {items.map((item, index) => (
        <ProgressBar key={index} item={item} animate={animate} />
      ))}
    </div>
  )
}
