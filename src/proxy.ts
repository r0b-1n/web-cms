import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale } from './i18n/locales'

// Adds the x-pathname header (required by the TOTP plugin's admin views)
// and redirects unprefixed frontend paths to the default locale (`/` → `/de`).
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const firstSegment = pathname.split('/')[1]

  if (isLocale(firstSegment) || pathname.startsWith('/admin')) {
    const response = NextResponse.next()
    response.headers.append('x-pathname', pathname)
    return response
  }

  const url = req.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url, 307)
}

export const config = {
  // Skip Payload API, preview routes, Next internals and any file with an extension
  matcher: ['/((?!api|next|_next|.*\\..*).*)'],
}
