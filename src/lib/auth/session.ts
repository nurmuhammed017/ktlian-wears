import { generateToken, verifyToken, type JWTPayload } from './jwt';
import { 
  createSession, 
  getSessionByToken, 
  getSessionWithUser, 
  deleteSession, 
  deleteExpiredSessions,
  deleteUserSessions 
} from '@/lib/db/queries';
import type { User, Session } from '@/lib/db/schema';
import { cookies } from 'next/headers';

// Session configuration
const SESSION_COOKIE_NAME = 'auth-session';
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

/**
 * Create a new session for a user
 * @param user - The user to create a session for
 * @returns Promise<{ token: string; session: Session }> - The session token and session data
 */
export async function createUserSession(user: User): Promise<{ token: string; session: Session }> {
  try {
    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    // Calculate expiration date
    const expiresAt = new Date(Date.now() + SESSION_DURATION);

    // Create session in database
    const session = await createSession({
      userId: user.id,
      token,
      expiresAt
    });

    return { token, session };
  } catch (error) {
    console.error('Error creating user session:', error);
    throw new Error('Failed to create session');
  }
}

/**
 * Validate a session token and return user data
 * @param token - The session token to validate
 * @returns Promise<{ user: User; session: Session } | null> - User and session data or null if invalid
 */
export async function validateSession(token: string): Promise<{ user: User; session: Session } | null> {
  try {
    // First verify JWT token
    const jwtPayload = verifyToken(token);
    
    // Then check if session exists in database
    const sessionData = await getSessionWithUser(token);
    
    if (!sessionData) {
      return null;
    }

    // Check if session is expired
    if (new Date() > sessionData.session.expiresAt) {
      // Clean up expired session
      await deleteSession(token);
      return null;
    }

    // Check if JWT payload matches session data
    if (jwtPayload.userId !== sessionData.session.userId) {
      return null;
    }

    return {
      user: sessionData.user,
      session: sessionData.session
    };
  } catch (error) {
    console.error('Error validating session:', error);
    return null;
  }
}

/**
 * Invalidate a session (logout)
 * @param token - The session token to invalidate
 * @returns Promise<boolean> - True if session was invalidated, false otherwise
 */
export async function invalidateSession(token: string): Promise<boolean> {
  try {
    await deleteSession(token);
    return true;
  } catch (error) {
    console.error('Error invalidating session:', error);
    return false;
  }
}

/**
 * Invalidate all sessions for a user
 * @param userId - The user ID to invalidate sessions for
 * @returns Promise<boolean> - True if sessions were invalidated, false otherwise
 */
export async function invalidateUserSessions(userId: string): Promise<boolean> {
  try {
    await deleteUserSessions(userId);
    return true;
  } catch (error) {
    console.error('Error invalidating user sessions:', error);
    return false;
  }
}

/**
 * Clean up expired sessions from the database
 * @returns Promise<boolean> - True if cleanup was successful, false otherwise
 */
export async function cleanupExpiredSessions(): Promise<boolean> {
  try {
    await deleteExpiredSessions();
    return true;
  } catch (error) {
    console.error('Error cleaning up expired sessions:', error);
    return false;
  }
}

/**
 * Set session cookie in the browser
 * @param token - The session token to set
 */
export function setSessionCookie(token: string): void {
  try {
    const cookieStore = cookies();
    const expiresAt = new Date(Date.now() + SESSION_DURATION);
    
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: expiresAt,
      path: '/'
    });
  } catch (error) {
    console.error('Error setting session cookie:', error);
    throw new Error('Failed to set session cookie');
  }
}

/**
 * Get session token from cookie
 * @returns string | null - The session token or null if not found
 */
export function getSessionToken(): string | null {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME);
    return token?.value || null;
  } catch (error) {
    console.error('Error getting session token:', error);
    return null;
  }
}

/**
 * Clear session cookie
 */
export function clearSessionCookie(): void {
  try {
    const cookieStore = cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
  } catch (error) {
    console.error('Error clearing session cookie:', error);
    throw new Error('Failed to clear session cookie');
  }
}

/**
 * Get current authenticated user from session
 * @returns Promise<User | null> - The authenticated user or null if not authenticated
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const token = getSessionToken();
    if (!token) {
      return null;
    }

    const sessionData = await validateSession(token);
    return sessionData?.user || null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

/**
 * Check if user is authenticated
 * @returns Promise<boolean> - True if user is authenticated, false otherwise
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * Refresh a session (extend expiration)
 * @param token - The current session token
 * @returns Promise<{ token: string; session: Session } | null> - New session data or null if failed
 */
export async function refreshSession(token: string): Promise<{ token: string; session: Session } | null> {
  try {
    const sessionData = await validateSession(token);
    if (!sessionData) {
      return null;
    }

    // Delete old session
    await deleteSession(token);

    // Create new session
    const newSessionData = await createUserSession(sessionData.user);
    return newSessionData;
  } catch (error) {
    console.error('Error refreshing session:', error);
    return null;
  }
}
