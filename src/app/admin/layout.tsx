'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { AdminHeader, AdminBreadcrumbs } from '@/components/admin';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function checkAdminAccess() {
      
      if (!user) {
        router.replace('/login?returnUrl=/admin&error=auth_required');
        return;
      }

      // Check if user has admin role
      const userRole = (user as { role?: string })?.role;
      
      if (userRole === 'admin' || userRole === 'super_admin') {
        setIsAdmin(true);
      } else {
        // Try profile API as fallback
        try {
          const response = await fetch('/api/auth/profile');
          const data = await response.json();

          if (data.success && data.user && (data.user.role === 'admin' || data.user.role === 'super_admin')) {
            setIsAdmin(true);
          } else {
            router.replace('/access-denied?reason=admin_required');
            return;
          }
        } catch (error) {
          console.error('Admin access check failed:', error);
          router.replace('/access-denied?reason=admin_required');
          return;
        }
      }
      setIsCheckingAuth(false);
    }

    checkAdminAccess();
  }, [user, router]);


  // Show loading while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="xl" />
          <p className="mt-4 text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not admin (redirects will handle this)
  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <AdminHeader />

      {/* Breadcrumbs */}
      <AdminBreadcrumbs />

      {/* Page content */}
      <main className="flex-1">
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}