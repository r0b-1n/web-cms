'use client'

import React, { useCallback, useEffect, useState } from 'react'

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { dictionary } from '@/i18n/dictionary'
import { defaultLocale, isLocale } from '@/i18n/locales'
import { cn } from '@/utilities/ui'

type Props = {
  slides: React.ReactNode[]
  locale?: string
}

export const TestimonialCarouselBlockClient: React.FC<Props> = ({ slides, locale }) => {
  const t = dictionary[isLocale(locale) ? locale : defaultLocale]

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())

    const onSelect = (): void => setSelectedIndex(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on('select', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  const scrollPrev = useCallback((): void => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback((): void => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number): void => emblaApi?.scrollTo(index), [emblaApi])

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
