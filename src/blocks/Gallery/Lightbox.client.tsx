'use client'

import React, { useCallback, useEffect, useState } from 'react'

type LightboxImage = {
  url: string
  alt?: string | null
}

type Props = {
  images: LightboxImage[]
  children: React.ReactNode[]
}

export const LightboxGallery: React.FC<Props> = ({ images, children }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const open = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  const close = useCallback(() => {
    setActiveIndex(null)
  }, [])

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length))
  }, [images.length])

  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % images.length))
  }, [images.length])

  useEffect(() => {
    if (activeIndex === null) return

    document.documentElement.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.documentElement.style.overflow = ''
    }
  }, [activeIndex, close, prev, next])

  return (
    <>
      {children.map((child, i) => (
        <button
          key={i}
          type="button"
          onClick={() => open(i)}
          className="cursor-zoom-in focus:outline-none"
          aria-label={images[i]?.alt || `Bild ${i + 1} vergrößern`}
          style={{ all: 'unset', display: 'contents' }}
        >
          {child}
        </button>
      ))}

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bildvorschau"
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
          onClick={close}
        >
          {/* Prev button */}
          <button
            type="button"
            aria-label="Vorheriges Bild"
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl leading-none select-none hover:text-gray-300 focus:outline-none focus:text-gray-300"
          >
            &#8249;
          </button>

          {/* Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeIndex].url}
            alt={images[activeIndex].alt || ''}
            onClick={(e) => e.stopPropagation()}
            className="object-contain"
            style={{ maxHeight: '90vh', maxWidth: '90vw' }}
          />

          {/* Next button */}
          <button
            type="button"
            aria-label="Nächstes Bild"
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl leading-none select-none hover:text-gray-300 focus:outline-none focus:text-gray-300"
          >
            &#8250;
          </button>

          {/* Close button */}
          <button
            type="button"
            aria-label="Schließen"
            onClick={close}
            className="absolute top-4 right-4 text-white text-3xl leading-none select-none hover:text-gray-300 focus:outline-none focus:text-gray-300"
          >
            &times;
          </button>
        </div>
      )}
    </>
  )
}
