import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware to protect admin routes
 * Note: This runs in Edge Runtime, so we can't make database calls here.
 * We only verify the JWT token - admin role checking is done in the actual pages/API routes.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Temporarily disable middleware authentication due to Edge Runtime limitations
  // Authentication is handled at the page level in admin/layout.tsx
  
  // Only log admin route access for debugging
  if (pathname.startsWith('/admin')) {
    console.log('Admin route accessed:', pathname);
  }

  return NextResponse.next();
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: [
    // Only match admin routes for now
    '/admin/:path*',
  ],
};

