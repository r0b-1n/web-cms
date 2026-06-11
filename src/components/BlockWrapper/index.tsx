import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import {
  backgroundClasses,
  gradientClasses,
  overlayClasses,
  spacingBottomClasses,
  spacingTopClasses,
  textAlignClasses,
  widthClasses,
  type AnimationToken,
  type ColorToken,
  type GradientToken,
  type OverlayToken,
  type SpacingToken,
  type TextAlignToken,
  type WidthToken,
} from '@/design/tokens'

export type BlockSettings = {
  anchorId?: string | null
  animation?: AnimationToken | null
  background?: ColorToken | null
  backgroundImage?: MediaType | number | null
  backgroundType?: 'color' | 'gradient' | 'image' | null
  gradient?: GradientToken | null
  overlay?: OverlayToken | null
  spacingBottom?: SpacingToken | null
  spacingTop?: SpacingToken | null
  textAlign?: TextAlignToken | null
  width?: WidthToken | null
} | null

/**
 * Frontend counterpart of the shared `blockSettings` field group.
 * Renders the section shell (background color/gradient/image with overlay,
 * vertical spacing, anchor) and the width container every block lives in.
 */
export const BlockWrapper: React.FC<{
  children: React.ReactNode
  settings?: BlockSettings
}> = ({ children, settings }) => {
  const backgroundImage =
    settings?.backgroundImage && typeof settings.backgroundImage === 'object'
      ? settings.backgroundImage
      : null

  // Image without a populated upload degrades to the default color background
  const backgroundType =
    settings?.backgroundType === 'image' && !backgroundImage
      ? 'color'
      : (settings?.backgroundType ?? 'color')

  const backgroundClass =
    backgroundType === 'gradient'
      ? (gradientClasses[settings?.gradient ?? 'primary'] ?? gradientClasses.primary)
      : backgroundType === 'image'
        ? 'relative isolate overflow-hidden text-white'
        : (backgroundClasses[settings?.background ?? 'default'] ?? backgroundClasses.default)

  const spacingTop = spacingTopClasses[settings?.spacingTop ?? 'normal'] ?? spacingTopClasses.normal
  const spacingBottom =
    spacingBottomClasses[settings?.spacingBottom ?? 'normal'] ?? spacingBottomClasses.normal
  const width = widthClasses[settings?.width ?? 'normal'] ?? widthClasses.normal
  const textAlign = textAlignClasses[settings?.textAlign ?? 'left'] ?? textAlignClasses.left

  const animation = settings?.animation ?? 'none'
  const content =
    animation === 'none' ? children : <Reveal animation={animation}>{children}</Reveal>

  return (
    <section
      className={cn(backgroundClass, spacingTop, spacingBottom)}
      id={settings?.anchorId || undefined}
    >
      {backgroundType === 'image' && backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Media
            imgClassName="absolute inset-0 h-full w-full object-cover"
            resource={backgroundImage}
          />
          <div
            className={cn(
              'absolute inset-0',
              overlayClasses[settings?.overlay ?? 'medium'] ?? overlayClasses.medium,
            )}
          />
        </div>
      )}
      <div className={cn(width, textAlign)}>{content}</div>
    </section>
  )
}
