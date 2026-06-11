import Link from 'next/link'
import React from 'react'

import type { Page } from '@/payload-types'
import type { Locale } from '@/i18n/locales'

import { getServerSideURL } from '@/utilities/getURL'

/**
 * Breadcrumb trail for nested pages (data from the nested-docs plugin),
 * including BreadcrumbList structured data for search engines.
 */
export const Breadcrumbs: React.FC<{
  items: Page['breadcrumbs']
  locale: Locale
}> = ({ items, locale }) => {
  const crumbs = (items ?? []).filter((crumb) => Boolean(crumb.url && crumb.label))
  if (crumbs.length < 2) return null

  const serverUrl = getServerSideURL()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: `${serverUrl}/${locale}${crumb.url}`,
    })),
  }

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1
          return (
            <li className="flex items-center gap-1" key={index}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" className="text-foreground">
                  {crumb.label}
                </span>
              ) : (
                <Link className="hover:underline" href={`/${locale}${crumb.url}`}>
                  {crumb.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
    </nav>
  )
}
