import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const parts = host.split('.');
  let slug = 'crescent-grammar';

  if (parts.length >= 2 && parts[parts.length - 1] === 'localhost' && parts[0] !== 'localhost') {
    slug = parts[0];
  } else if (parts.length >= 3 && !['www', 'api'].includes(parts[0])) {
    slug = parts[0];
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-tenant-slug', slug);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
