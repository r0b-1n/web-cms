import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'
import type { Locale } from '@/i18n/locales'

import { AccordionBlock } from '@/blocks/Accordion/Component'
import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { CardsBlock } from '@/blocks/Cards/Component'
import { ColumnsBlock } from '@/blocks/Columns/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { CountdownBlock } from '@/blocks/Countdown/Component'
import { CustomHtmlBlock } from '@/blocks/CustomHtml/Component'
import { DividerBlock } from '@/blocks/Divider/Component'
import { EmbedBlock } from '@/blocks/Embed/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { IconListBlock } from '@/blocks/IconList/Component'
import { ImageTextBlock } from '@/blocks/ImageText/Component'
import { LogoMarqueeBlock } from '@/blocks/LogoMarquee/Component'
import { LogosBlock } from '@/blocks/Logos/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { NoticeBlock } from '@/blocks/Notice/Component'
import { PricingBlock } from '@/blocks/Pricing/Component'
import { ProgressBlock } from '@/blocks/Progress/Component'
import { QuoteBlock } from '@/blocks/Quote/Component'
import { ShareBlock } from '@/blocks/Share/Component'
import { SliderBlock } from '@/blocks/Slider/Component'
import { StarRatingBlock } from '@/blocks/StarRating/Component'
import { StatsBlock } from '@/blocks/Stats/Component'
import { TableOfContentsBlock } from '@/blocks/TableOfContents/Component'
import { TabsBlock } from '@/blocks/Tabs/Component'
import { TeamBlock } from '@/blocks/Team/Component'
import { TestimonialCarouselBlock } from '@/blocks/TestimonialCarousel/Component'
import { TimelineBlock } from '@/blocks/Timeline/Component'
import { BlockWrapper, type BlockSettings } from '@/components/BlockWrapper'

const blockComponents = {
  accordion: AccordionBlock,
  archive: ArchiveBlock,
  cards: CardsBlock,
  columns: ColumnsBlock,
  content: ContentBlock,
  countdown: CountdownBlock,
  cta: CallToActionBlock,
  customHtml: CustomHtmlBlock,
  divider: DividerBlock,
  embed: EmbedBlock,
  formBlock: FormBlock,
  gallery: GalleryBlock,
  iconList: IconListBlock,
  imageText: ImageTextBlock,
  logoMarquee: LogoMarqueeBlock,
  logos: LogosBlock,
  mediaBlock: MediaBlock,
  notice: NoticeBlock,
  pricing: PricingBlock,
  progress: ProgressBlock,
  quote: QuoteBlock,
  share: ShareBlock,
  slider: SliderBlock,
  starRating: StarRatingBlock,
  stats: StatsBlock,
  tableOfContents: TableOfContentsBlock,
  tabs: TabsBlock,
  team: TeamBlock,
  testimonialCarousel: TestimonialCarouselBlock,
  timeline: TimelineBlock,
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
