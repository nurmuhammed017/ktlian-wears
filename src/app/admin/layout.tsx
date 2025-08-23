'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { AdminHeader, AdminSidebar, AdminBreadcrumbs } from '@/components/admin';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function checkAdminAccess() {
      if (!user) {
        // User not logged in - redirect to login
        router.replace('/login?returnUrl=/admin&error=auth_required');
        return;
      }

      try {
        // Check if user has admin role
        const response = await fetch('/api/auth/profile');
        const data = await response.json();

        if (data.success && data.user) {
          const userData = data.user;

          if (userData.role === 'admin' || userData.role === 'super_admin') {
            setIsAdmin(true);
          } else {
            // User is not admin - redirect to access denied
            router.replace('/access-denied?reason=admin_required');
            return;
          }
        } else {
          // Error getting user data - redirect to login
          router.replace('/login?error=auth_error');
          return;
        }
      } catch (error) {
        console.error('Error checking admin access:', error);
        router.replace('/login?error=auth_error');
        return;
      }

      setIsCheckingAuth(false);
    }

    checkAdminAccess();
  }, [user, router]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Show loading while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="large" />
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
      {/* Sidebar */}
      <AdminSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Header */}
        <AdminHeader onMenuToggle={toggleSidebar} isSidebarOpen={isSidebarOpen} />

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
    </div>
  );
}
