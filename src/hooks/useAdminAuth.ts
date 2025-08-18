'use client';

import { useState, useEffect } from 'react';
import { AdminUser, AdminSession } from '@/types';

const ADMIN_SESSION_KEY = 'ktlian-admin-session';

// Mock admin users - in production, this would come from a database
const MOCK_ADMIN_USERS: AdminUser[] = [
  {
    id: '1',
    email: 'admin@ktlianwears.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'super@ktlianwears.com',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'super_admin',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export function useAdminAuth() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session from localStorage on mount
  useEffect(() => {
    const savedSession = localStorage.getItem(ADMIN_SESSION_KEY);
    if (savedSession) {
      try {
        const parsedSession = JSON.parse(savedSession);
        // Check if session is still valid
        if (new Date(parsedSession.expiresAt) > new Date()) {
          setSession(parsedSession);
        } else {
          localStorage.removeItem(ADMIN_SESSION_KEY);
        }
      } catch (error) {
        console.error('Error loading admin session:', error);
        localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  // Save session to localStorage whenever it changes
  useEffect(() => {
    if (session) {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    }
  }, [session]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Mock authentication - in production, this would be an API call
      const user = MOCK_ADMIN_USERS.find(u => u.email === email);
      
      if (!user) {
        return { success: false, error: 'Invalid credentials' };
      }

      // Mock password check - in production, this would verify against hashed password
      if (password !== 'admin123') {
        return { success: false, error: 'Invalid credentials' };
      }

      const newSession: AdminSession = {
        user,
        token: `admin-token-${Date.now()}`,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      };

      setSession(newSession);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = () => {
    setSession(null);
  };

  const isAuthenticated = !!session;
  const isSuperAdmin = session?.user.role === 'super_admin';

  return {
    session,
    isLoading,
    login,
    logout,
    isAuthenticated,
    isSuperAdmin,
  };
}
