import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale } from './i18n/locales'

// Redirects paths without a locale prefix to the default locale (`/` → `/de`).
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const firstSegment = pathname.split('/')[1]

  if (isLocale(firstSegment)) {
    return NextResponse.next()
  }

  const url = req.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url, 307)
}

export const config = {
  // Skip Payload API/admin, preview routes, Next internals and any file with an extension (sitemaps, media, favicons)
  matcher: ['/((?!api|admin|next|_next|.*\\..*).*)'],
}
