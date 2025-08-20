import { NextRequest, NextResponse } from 'next/server';
import { getSessionToken, invalidateSession } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
  try {
    // Get session token from cookie
    const token = getSessionToken();
    
    if (token) {
      // Invalidate session in database
      await invalidateSession(token);
    }
    
    // Create response
    const response = NextResponse.json(
      { message: 'Logout successful' },
      { status: 200 }
    );
    
    // Clear session cookie
    response.cookies.delete('auth-session');
    
    return response;
    
  } catch (error) {
    console.error('Logout error:', error);
    
    // Even if there's an error, clear the cookie
    const response = NextResponse.json(
      { message: 'Logout successful' },
      { status: 200 }
    );
    
    response.cookies.delete('auth-session');
    
    return response;
  }
}
