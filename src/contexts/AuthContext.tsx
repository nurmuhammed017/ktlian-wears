'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '@/lib/db/schema';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: UpdateProfileData) => Promise<{ success: boolean; error?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (token: string, password: string, confirmPassword: string) => Promise<{ success: boolean; error?: string }>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  email?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    console.log('🔍 [AUTH-CONTEXT] Starting auth status check...');
    try {
      console.log('🌐 [AUTH-CONTEXT] Calling /api/auth/profile...');
      const response = await fetch('/api/auth/profile');
      console.log('🌐 [AUTH-CONTEXT] Profile response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ [AUTH-CONTEXT] Profile response data:', data);
        console.log('✅ [AUTH-CONTEXT] Setting user in context:', data.user);
        setUser(data.user);
      } else {
        console.log('❌ [AUTH-CONTEXT] Profile response not ok, setting user to null');
        setUser(null);
      }
    } catch (error) {
      console.error('❌ [AUTH-CONTEXT] Auth check failed:', error);
      setUser(null);
    } finally {
      console.log('✅ [AUTH-CONTEXT] Auth check complete, setting loading=false');
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    console.log('🔍 [AUTH-CONTEXT] Starting login process...');
    console.log('🔍 [AUTH-CONTEXT] Email:', email);
    try {
      console.log('🌐 [AUTH-CONTEXT] Calling /api/auth/login...');
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      console.log('🌐 [AUTH-CONTEXT] Login response status:', response.status);
      const data = await response.json();
      console.log('🌐 [AUTH-CONTEXT] Login response data:', data);

      if (response.ok) {
        console.log('✅ [AUTH-CONTEXT] Login successful, setting user:', data.user);
        setUser(data.user);
        return { success: true };
      } else {
        console.log('❌ [AUTH-CONTEXT] Login failed:', data.error);
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('❌ [AUTH-CONTEXT] Login error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear user state even if API call fails
      setUser(null);
    }
  };

  const updateProfile = async (data: UpdateProfileData) => {
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        setUser(responseData.user);
        return { success: true };
      } else {
        return { success: false, error: responseData.error || 'Update failed' };
      }
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const forgotPassword = async (email: string) => {
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Request failed' };
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const resetPassword = async (token: string, password: string, confirmPassword: string) => {
    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Reset failed' };
      }
    } catch (error) {
      console.error('Reset password error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    forgotPassword,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
