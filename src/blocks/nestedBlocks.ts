import type { Block } from 'payload'

import { Accordion } from './Accordion/config'
import { CallToAction } from './CallToAction/config'
import { Content } from './Content/config'
import { Divider } from './Divider/config'
import { Embed } from './Embed/config'
import { FormBlock } from './Form/config'
import { IconList } from './IconList/config'
import { MediaBlock } from './MediaBlock/config'
import { Notice } from './Notice/config'
import { Quote } from './Quote/config'
import { StarRating } from './StarRating/config'
import { Stats } from './Stats/config'

/**
 * Blocks allowed inside a column of the Columns block.
 * Deliberately excluded: columns (no recursion), archive (full-width query
 * block), slider/gallery/logos/logoMarquee/team/pricing/tabs/timeline
 * (full-width by design) and customHtml (admin-only).
 */
export const nestedBlocks: Block[] = [
  Content,
  MediaBlock,
  Embed,
  CallToAction,
  Quote,
  Accordion,
  Divider,
  FormBlock,
  Stats,
  Notice,
  IconList,
  StarRating,
]
