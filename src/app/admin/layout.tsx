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
      console.log('🔍 [ADMIN-LAYOUT] Starting admin access check...');
      console.log('🔍 [ADMIN-LAYOUT] User from context:', user);
      
      if (!user) {
        console.log('❌ [ADMIN-LAYOUT] No user in context - redirecting to login');
        router.replace('/login?returnUrl=/admin&error=auth_required');
        return;
      }

      console.log('✅ [ADMIN-LAYOUT] User found in context, checking admin role...');

      try {
        console.log('🌐 [ADMIN-LAYOUT] Calling /api/auth/profile...');
        const response = await fetch('/api/auth/profile');
        console.log('🌐 [ADMIN-LAYOUT] Profile API response status:', response.status);
        
        const data = await response.json();
        console.log('🌐 [ADMIN-LAYOUT] Profile API response data:', data);

        if (data.success && data.user) {
          const userData = data.user;
          console.log('✅ [ADMIN-LAYOUT] Profile API success, user data:', userData);
          console.log('✅ [ADMIN-LAYOUT] User role:', userData.role);

          if (userData.role === 'admin' || userData.role === 'super_admin') {
            console.log('🎉 [ADMIN-LAYOUT] User is admin! Setting isAdmin=true');
            setIsAdmin(true);
          } else {
            console.log('❌ [ADMIN-LAYOUT] User is not admin, role:', userData.role);
            console.log('❌ [ADMIN-LAYOUT] Redirecting to access denied');
            router.replace('/access-denied?reason=admin_required');
            return;
          }
        } else {
          console.log('❌ [ADMIN-LAYOUT] Profile API failed or no user data');
          console.log('❌ [ADMIN-LAYOUT] Response:', data);
          console.log('❌ [ADMIN-LAYOUT] Redirecting to login');
          router.replace('/login?error=auth_error');
          return;
        }
      } catch (error) {
        console.error('❌ [ADMIN-LAYOUT] Error checking admin access:', error);
        console.log('❌ [ADMIN-LAYOUT] Redirecting to login due to error');
        router.replace('/login?error=auth_error');
        return;
      }

      console.log('✅ [ADMIN-LAYOUT] Admin access check complete, setting isCheckingAuth=false');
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
