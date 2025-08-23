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

      // Temporary fix: Check user role from context instead of API
      // Since login works but profile API is causing 500 errors
      console.log('🔍 [ADMIN-LAYOUT] Checking user role from context...');
      console.log('🔍 [ADMIN-LAYOUT] User object:', user);
      
      // Check if user has admin role (user should have role from login)
      const userRole = (user as { role?: string })?.role;
      console.log('🔍 [ADMIN-LAYOUT] User role from context:', userRole);
      
      if (userRole === 'admin' || userRole === 'super_admin') {
        console.log('🎉 [ADMIN-LAYOUT] User has admin role in context! Setting isAdmin=true');
        setIsAdmin(true);
      } else {
        console.log('❌ [ADMIN-LAYOUT] User role in context is not admin:', userRole);
        console.log('🔄 [ADMIN-LAYOUT] Trying profile API as fallback...');
        
        try {
          const response = await fetch('/api/auth/profile');
          console.log('🌐 [ADMIN-LAYOUT] Profile API response status:', response.status);
          
          const data = await response.json();
          console.log('🌐 [ADMIN-LAYOUT] Profile API response data:', data);

          if (data.success && data.user && (data.user.role === 'admin' || data.user.role === 'super_admin')) {
            console.log('🎉 [ADMIN-LAYOUT] Profile API confirms admin role! Setting isAdmin=true');
            setIsAdmin(true);
          } else {
            console.log('❌ [ADMIN-LAYOUT] User is not admin, redirecting to access denied');
            router.replace('/access-denied?reason=admin_required');
            return;
          }
        } catch (error) {
          console.error('❌ [ADMIN-LAYOUT] Profile API failed, assuming not admin:', error);
          router.replace('/access-denied?reason=admin_required');
          return;
        }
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
