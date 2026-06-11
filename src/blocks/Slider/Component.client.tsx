'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'

import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { dictionary } from '@/i18n/dictionary'
import { defaultLocale, isLocale } from '@/i18n/locales'
import { cn } from '@/utilities/ui'

type Props = {
  slides: React.ReactNode[]
  autoplay?: boolean
  intervalMs?: number
  locale?: string
}

export const SliderBlockClient: React.FC<Props> = (props) => {
  const { slides, autoplay = false, intervalMs = 5000, locale } = props

  const t = dictionary[isLocale(locale) ? locale : defaultLocale]

  const plugins = useMemo(
    () => (autoplay ? [Autoplay({ delay: intervalMs, playOnInit: false })] : []),
    [autoplay, intervalMs],
  )

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, plugins)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on('select', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  // Start autoplay only after hydration and only when the user does not prefer reduced motion.
  useEffect(() => {
    if (!emblaApi || !autoplay) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    emblaApi.plugins()?.autoplay?.play()
  }, [emblaApi, autoplay])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi])

  return (
    <div>
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, index) => (
              <div className="min-w-0 flex-[0_0_100%]" key={index}>
                {slide}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-label={t.sliderPrev}
          onClick={scrollPrev}
          className="absolute top-1/2 -translate-y-1/2 left-3 rounded-full bg-background/80 p-2 hover:bg-background"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label={t.sliderNext}
          onClick={scrollNext}
          className="absolute top-1/2 -translate-y-1/2 right-3 rounded-full bg-background/80 p-2 hover:bg-background"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${t.sliderGoTo} ${index + 1}`}
            onClick={() => scrollTo(index)}
            className={cn(
              'h-2.5 w-2.5 rounded-full transition-colors',
              index === selectedIndex
                ? 'bg-primary'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50',
            )}
          />
        ))}
      </div>
    </div>
  )
}
