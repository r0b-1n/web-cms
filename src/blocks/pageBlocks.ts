import type { Block } from 'payload'

import { Accordion } from './Accordion/config'
import { Archive } from './ArchiveBlock/config'
import { CallToAction } from './CallToAction/config'
import { Cards } from './Cards/config'
import { Columns } from './Columns/config'
import { Content } from './Content/config'
import { Countdown } from './Countdown/config'
import { CustomHtml } from './CustomHtml/config'
import { Divider } from './Divider/config'
import { Embed } from './Embed/config'
import { FormBlock } from './Form/config'
import { Gallery } from './Gallery/config'
import { IconList } from './IconList/config'
import { ImageText } from './ImageText/config'
import { LogoMarquee } from './LogoMarquee/config'
import { Logos } from './Logos/config'
import { MediaBlock } from './MediaBlock/config'
import { Notice } from './Notice/config'
import { Pricing } from './Pricing/config'
import { Progress } from './Progress/config'
import { Quote } from './Quote/config'
import { Share } from './Share/config'
import { Slider } from './Slider/config'
import { StarRating } from './StarRating/config'
import { Stats } from './Stats/config'
import { TableOfContents } from './TableOfContents/config'
import { Tabs } from './Tabs/config'
import { Team } from './Team/config'
import { TestimonialCarousel } from './TestimonialCarousel/config'
import { Timeline } from './Timeline/config'

/** Full block registry for page-like layout fields (Pages + Templates). */
export const pageBlocks: Block[] = [
  Content,
  ImageText,
  Cards,
  MediaBlock,
  Gallery,
  Accordion,
  Quote,
  Logos,
  CallToAction,
  Archive,
  FormBlock,
  Divider,
  Columns,
  Slider,
  LogoMarquee,
  Embed,
  Tabs,
  Timeline,
  Stats,
  Team,
  Pricing,
  Notice,
  Share,
  IconList,
  Countdown,
  Progress,
  StarRating,
  TableOfContents,
  TestimonialCarousel,
  CustomHtml,
]
