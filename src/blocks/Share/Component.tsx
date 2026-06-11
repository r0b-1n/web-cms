'use client'

import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Facebook, Linkedin, Mail, MessageCircle, Share2, Twitter } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/utilities/ui'

type Platform = 'linkedin' | 'x' | 'facebook' | 'whatsapp' | 'email'

type Props = {
  heading?: string | null
  platforms?: Platform[] | null
  disableInnerContainer?: boolean
  locale?: string
}

const platformConfig: Record<
  Platform,
  {
    label: string
    Icon: LucideIcon
    buildHref: (url: string, title: string) => string
  }
> = {
  linkedin: {
    label: 'LinkedIn',
    Icon: Linkedin,
    buildHref: (url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  x: {
    label: 'X (Twitter)',
    Icon: Twitter,
    buildHref: (url) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`,
  },
  facebook: {
    label: 'Facebook',
    Icon: Facebook,
    buildHref: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  whatsapp: {
    label: 'WhatsApp',
    Icon: MessageCircle,
    buildHref: (url) => `https://wa.me/?text=${encodeURIComponent(url)}`,
  },
  email: {
    label: 'E-Mail',
    Icon: Mail,
    buildHref: (url, title) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
  },
}

const buttonClasses =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted'

export const ShareBlock: React.FC<Props> = (props) => {
  const { heading, platforms } = props

  const pathname = usePathname()
  const [shareUrl, setShareUrl] = useState<string | null>(null)
  const [pageTitle, setPageTitle] = useState('')
  const [canNativeShare, setCanNativeShare] = useState(false)

  useEffect(() => {
    setShareUrl(`${window.location.origin}${pathname}`)
    setPageTitle(document.title)
    setCanNativeShare(typeof navigator.share === 'function')
  }, [pathname])

  const selected: Platform[] = platforms?.length ? platforms : ['linkedin', 'email']

  const handleNativeShare = async () => {
    if (!shareUrl) return
    try {
      await navigator.share({ url: shareUrl })
    } catch {
      // User cancelled or sharing failed — nothing to do.
    }
  }

  return (
    <div>
      {heading && <h3 className="mb-4 text-lg font-semibold">{heading}</h3>}
      <div className="flex flex-wrap items-center gap-3">
        {canNativeShare && (
          <button type="button" onClick={handleNativeShare} className={cn(buttonClasses)}>
            <Share2 className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Teilen</span>
          </button>
        )}
        {selected.map((platform) => {
          const entry = platformConfig[platform]
          if (!entry) return null
          const { Icon, label, buildHref } = entry
          const isEmail = platform === 'email'

          return (
            <a
              key={platform}
              href={shareUrl ? buildHref(shareUrl, pageTitle) : '#'}
              className={cn(buttonClasses)}
              {...(isEmail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
