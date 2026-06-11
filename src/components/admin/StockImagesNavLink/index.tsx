'use client'

import { useConfig } from '@payloadcms/ui'
import Link from 'next/link'
import React from 'react'

/** Sidebar link to the custom Stock-Bilder admin view. */
export const StockImagesNavLink: React.FC = () => {
  const { config } = useConfig()

  return (
    <Link className="nav__link" href={`${config.routes.admin}/stock-bilder`}>
      Stock-Bilder
    </Link>
  )
}
