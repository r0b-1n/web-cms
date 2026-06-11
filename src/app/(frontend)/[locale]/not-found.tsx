'use client'

import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'
import { dictionary } from '@/i18n/dictionary'
import { useLocale } from '@/i18n/useLocale'

export default function NotFound() {
  const locale = useLocale()
  const t = dictionary[locale]

  return (
    <div className="container py-28">
      <div className="prose max-w-none">
        <h1 style={{ marginBottom: 0 }}>404</h1>
        <p className="mb-4">{t.notFoundText}</p>
      </div>
      <Button asChild variant="default">
        <Link href={`/${locale}`}>Home</Link>
      </Button>
    </div>
  )
}
