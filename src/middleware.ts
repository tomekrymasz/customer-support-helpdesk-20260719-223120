import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const sessionToken = request.cookies.get('session_token')?.value;

  // Static files and auth endpoints bypass
  if (path.startsWith('/_next') || path.startsWith('/api/') || path === '/' || path === '/login' || path === '/signup') {
    return NextResponse.next();
  }

  // Safe protection check
  if (!sessionToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
