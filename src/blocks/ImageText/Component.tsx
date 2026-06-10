import React from 'react'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import type { Media as MediaType, Page, Post } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

type LinkType = {
  type?: 'custom' | 'reference' | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  url?: string | null
  label?: string | null
  appearance?: 'default' | 'outline' | null
}

type Props = {
  media: MediaType | number | null
  richText?: DefaultTypedEditorState | null
  imagePosition?: 'left' | 'right' | null
  links?: { link: LinkType; id?: string | null }[] | null
  disableInnerContainer?: boolean
  locale?: string
}

export const ImageTextBlock: React.FC<Props> = (props) => {
  const { media, richText, imagePosition, links } = props

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 items-center">
      <div className={cn(imagePosition === 'right' && 'md:order-2')}>
        {media && (
          <Media imgClassName="w-full border border-border rounded-[0.8rem]" resource={media} />
        )}
      </div>
      <div className={cn(imagePosition === 'right' && 'md:order-1')}>
        {richText && <RichText data={richText} enableGutter={false} />}
        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-6">
            {links.map(({ link }, i) => {
              return <CMSLink key={i} size="lg" {...link} />
            })}
          </div>
        )}
      </div>
    </div>
  )
}
