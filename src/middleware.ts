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
