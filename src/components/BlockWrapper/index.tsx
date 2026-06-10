import React from 'react'

import { cn } from '@/utilities/ui'
import {
  backgroundClasses,
  spacingClasses,
  widthClasses,
  type ColorToken,
  type SpacingToken,
  type WidthToken,
} from '@/design/tokens'

export type BlockSettings = {
  anchorId?: string | null
  background?: ColorToken | null
  spacing?: SpacingToken | null
  width?: WidthToken | null
} | null

/**
 * Frontend counterpart of the shared `blockSettings` field group.
 * Renders the section shell (background, vertical spacing, anchor) and the
 * width container every block lives in.
 */
export const BlockWrapper: React.FC<{
  children: React.ReactNode
  settings?: BlockSettings
}> = ({ children, settings }) => {
  const background = backgroundClasses[settings?.background ?? 'default'] ?? backgroundClasses.default
  const spacing = spacingClasses[settings?.spacing ?? 'normal'] ?? spacingClasses.normal
  const width = widthClasses[settings?.width ?? 'normal'] ?? widthClasses.normal

  return (
    <section className={cn(background, spacing)} id={settings?.anchorId || undefined}>
      <div className={width}>{children}</div>
    </section>
  )
}
