import React, { Fragment } from 'react'

import type { Locale } from '@/i18n/locales'
import type { BlockSettings } from '@/components/BlockWrapper'

import { cn } from '@/utilities/ui'
import { Reveal } from '@/components/Reveal'
import {
  backgroundClasses,
  gradientClasses,
  textAlignClasses,
} from '@/design/tokens'

import { AccordionBlock } from '@/blocks/Accordion/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { DividerBlock } from '@/blocks/Divider/Component'
import { EmbedBlock } from '@/blocks/Embed/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { IconListBlock } from '@/blocks/IconList/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { NoticeBlock } from '@/blocks/Notice/Component'
import { QuoteBlock } from '@/blocks/Quote/Component'
import { StarRatingBlock } from '@/blocks/StarRating/Component'
import { StatsBlock } from '@/blocks/Stats/Component'

const nestedBlockComponents = {
  accordion: AccordionBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  divider: DividerBlock,
  embed: EmbedBlock,
  formBlock: FormBlock,
  iconList: IconListBlock,
  mediaBlock: MediaBlock,
  notice: NoticeBlock,
  quote: QuoteBlock,
  starRating: StarRatingBlock,
  stats: StatsBlock,
}

/**
 * Reduced wrapper for blocks inside a column. Unlike BlockWrapper there is
 * no full-width section: the column dictates width and outer spacing.
 * Applied from settings: color/gradient background (rendered as a padded
 * box), text alignment, scroll animation and anchor. Ignored: width,
 * spacingTop/Bottom (column uses a fixed gap) and image backgrounds
 * (degrade to default — not sensible at column size).
 */
const NestedBlockShell: React.FC<{
  children: React.ReactNode
  settings?: BlockSettings
}> = ({ children, settings }) => {
  const backgroundType = settings?.backgroundType ?? 'color'

  const backgroundClass =
    backgroundType === 'gradient'
      ? cn(gradientClasses[settings?.gradient ?? 'primary'] ?? gradientClasses.primary, 'rounded-lg p-6')
      : settings?.background && settings.background !== 'default'
        ? cn(backgroundClasses[settings.background] ?? '', 'rounded-lg p-6')
        : undefined

  const textAlign = textAlignClasses[settings?.textAlign ?? 'left'] ?? textAlignClasses.left

  const animation = settings?.animation ?? 'none'
  const content =
    animation === 'none' ? children : <Reveal animation={animation}>{children}</Reveal>

  return (
    <div className={cn(backgroundClass, textAlign)} id={settings?.anchorId || undefined}>
      {content}
    </div>
  )
}

export const RenderNestedBlocks: React.FC<{
  blocks?: { blockType: string; [key: string]: unknown }[] | null
  locale?: Locale
}> = ({ blocks, locale }) => {
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) return null

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType && blockType in nestedBlockComponents) {
          const Block = nestedBlockComponents[blockType as keyof typeof nestedBlockComponents]

          if (Block) {
            const settings = ('settings' in block ? block.settings : null) as BlockSettings

            return (
              <NestedBlockShell key={index} settings={settings}>
                {/* @ts-expect-error there may be some mismatch between the expected types here */}
                <Block {...block} disableInnerContainer locale={locale} />
              </NestedBlockShell>
            )
          }
        }
        return null
      })}
    </Fragment>
  )
}
