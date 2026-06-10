import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'
import type { Locale } from '@/i18n/locales'

import { AccordionBlock } from '@/blocks/Accordion/Component'
import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { CardsBlock } from '@/blocks/Cards/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { DividerBlock } from '@/blocks/Divider/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { ImageTextBlock } from '@/blocks/ImageText/Component'
import { LogosBlock } from '@/blocks/Logos/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { QuoteBlock } from '@/blocks/Quote/Component'
import { BlockWrapper, type BlockSettings } from '@/components/BlockWrapper'

const blockComponents = {
  accordion: AccordionBlock,
  archive: ArchiveBlock,
  cards: CardsBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  divider: DividerBlock,
  formBlock: FormBlock,
  gallery: GalleryBlock,
  imageText: ImageTextBlock,
  logos: LogosBlock,
  mediaBlock: MediaBlock,
  quote: QuoteBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
  locale?: Locale
}> = (props) => {
  const { blocks, locale } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              const settings = ('settings' in block ? block.settings : null) as BlockSettings

              return (
                <BlockWrapper key={index} settings={settings}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer locale={locale} />
                </BlockWrapper>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
