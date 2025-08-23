import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';

/**
 * Middleware to protect admin routes
 * Note: This runs in Edge Runtime, so we can't make database calls here.
 * We only verify the JWT token - admin role checking is done in the actual pages/API routes.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin routes
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next();
  }

  try {
    // Get auth token from cookies
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      // No token - redirect to login with return URL
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('returnUrl', pathname);
      loginUrl.searchParams.set('error', 'auth_required');
      return NextResponse.redirect(loginUrl);
    }

    // Verify JWT token
    const payload = verifyToken(token);
    if (!payload || typeof payload.userId !== 'string') {
      // Invalid token - redirect to login
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('returnUrl', pathname);
      loginUrl.searchParams.set('error', 'invalid_token');
      return NextResponse.redirect(loginUrl);
    }

    // Token is valid - allow access
    // Admin role checking will be done in the actual admin pages/API routes
    const response = NextResponse.next();
    
    // Add user ID to headers for use in API routes
    response.headers.set('X-User-Id', payload.userId);
    
    return response;

  } catch (error) {
    console.error('Middleware error:', error);
    
    // On error, redirect to login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('returnUrl', pathname);
    loginUrl.searchParams.set('error', 'auth_error');
    return NextResponse.redirect(loginUrl);
  }
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: [
    // Match all admin routes
    '/admin/:path*',
    // Exclude static files and API routes that don't need protection
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

/**
 * Helper function to get user ID from JWT token in API routes
 */
export function getUserFromToken(request: NextRequest): {
  success: boolean;
  userId?: string;
  error?: string;
} {
  try {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return { success: false, error: 'No authentication token' };
    }

    const payload = verifyToken(token);
    if (!payload || typeof payload.userId !== 'string') {
      return { success: false, error: 'Invalid authentication token' };
    }

    return { success: true, userId: payload.userId };

  } catch (error) {
    console.error('Error getting user from token:', error);
    return { success: false, error: 'Authentication error' };
  }
}
