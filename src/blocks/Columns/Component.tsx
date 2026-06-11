import React from 'react'

import type { Locale } from '@/i18n/locales'

import { cn } from '@/utilities/ui'
import { RenderNestedBlocks } from '@/blocks/RenderNestedBlocks'

type NestedBlockData = { blockType: string; [key: string]: unknown }

type Props = {
  columnOne?: NestedBlockData[] | null
  columnTwo?: NestedBlockData[] | null
  disableInnerContainer?: boolean
  locale?: Locale
  ratio?: '50-50' | '33-67' | '67-33' | null
  verticalAlign?: 'top' | 'center' | 'bottom' | null
}

const ratioClasses: Record<NonNullable<Props['ratio']>, string> = {
  '50-50': 'md:grid-cols-2',
  '33-67': 'md:grid-cols-[1fr_2fr]',
  '67-33': 'md:grid-cols-[2fr_1fr]',
}

const alignClasses: Record<NonNullable<Props['verticalAlign']>, string> = {
  top: 'items-start',
  center: 'items-center',
  bottom: 'items-end',
}

export const ColumnsBlock: React.FC<Props> = ({
  columnOne,
  columnTwo,
  locale,
  ratio,
  verticalAlign,
}) => {
  return (
    <div
      className={cn(
        'grid gap-8 lg:gap-12',
        ratioClasses[ratio ?? '50-50'],
        alignClasses[verticalAlign ?? 'top'],
      )}
    >
      <div className="flex min-w-0 flex-col gap-8">
        <RenderNestedBlocks blocks={columnOne} locale={locale} />
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <RenderNestedBlocks blocks={columnTwo} locale={locale} />
      </div>
    </div>
  )
}
