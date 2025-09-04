'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardStats } from '@/components/admin';

interface AdminUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [adminInfo, setAdminInfo] = useState<AdminUser | null>(null);

  useEffect(() => {
    if (user) {
      setAdminInfo(user as AdminUser);
    }
  }, [user]);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">
              Welcome back, {adminInfo?.firstName || 'Admin'}! Manage your store from here.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {adminInfo?.firstName ? `${adminInfo.firstName} ${adminInfo?.lastName || ''}`.trim() : 'Admin User'}
              </p>
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                {adminInfo?.role || 'admin'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Stats Placeholder */}
      <div className="mb-8">
        <DashboardStats />
      </div>

      {/* Welcome Message */}
      <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Clean Admin Panel</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Your admin panel is ready! Start building your features one by one. 
            Use the sidebar navigation to access different sections.
          </p>
          
          <div className="inline-flex items-center px-4 py-2 bg-purple-50 text-purple-700 rounded-lg border border-purple-200">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            System Ready
          </div>
        </div>
      </div>
    </div>
  );
}
