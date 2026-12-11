import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SESSION } from '@/lib/auth'

export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION)
  const { pathname, search } = request.nextUrl // '/stores/3', '/signin/a/b/c'
  const isGuestOnly = ['/signin'].some(route => pathname.startsWith(route))

  if (!hasSession && !isGuestOnly) {
    // http://localhost:3000 => http://localhost:3000/signin
    const url = new URL('/signin', request.url)
    url.searchParams.set('redirectTo', pathname + search)
    return NextResponse.redirect(url)
  }

  if (hasSession && isGuestOnly) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      // Prefetch 요청을 Proxy에서 제외!
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' }
      ]
    }
  ]
}
