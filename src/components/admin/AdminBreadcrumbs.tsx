'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface Breadcrumb {
  label: string;
  href: string;
  isActive?: boolean;
}

const routeLabels: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/products': 'Products',
  '/admin/products/new': 'Add Product',
  '/admin/products/categories': 'Categories',
  '/admin/orders': 'Orders',
  '/admin/users': 'Users',
  '/admin/analytics': 'Analytics',
  '/admin/settings': 'Settings',
};

export default function AdminBreadcrumbs() {
  const pathname = usePathname();

  const generateBreadcrumbs = (): Breadcrumb[] => {
    const pathSegments = pathname.split('/').filter(Boolean);
    const breadcrumbs: Breadcrumb[] = [];

    // Always start with Dashboard
    breadcrumbs.push({
      label: 'Dashboard',
      href: '/admin',
      isActive: pathname === '/admin',
    });

    // If we're not on the dashboard, add the current path segments
    if (pathname !== '/admin') {
      let currentPath = '';
      
      for (let i = 1; i < pathSegments.length; i++) {
        currentPath += `/${pathSegments[i]}`;
        const fullPath = `/admin${currentPath}`;
        
        // Skip if this is the dashboard (already added)
        if (fullPath === '/admin') continue;

        const label = routeLabels[fullPath] || pathSegments[i].charAt(0).toUpperCase() + pathSegments[i].slice(1);
        
        breadcrumbs.push({
          label,
          href: fullPath,
          isActive: fullPath === pathname,
        });
      }
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs if there's only one item (Dashboard)
  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8" aria-label="Breadcrumb">
      <div className="flex items-center space-x-2 py-3 text-sm">
        <svg
          className="w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6a2 2 0 01-2 2H10a2 2 0 01-2-2V5z"
          />
        </svg>

        {breadcrumbs.map((breadcrumb, index) => (
          <div key={breadcrumb.href} className="flex items-center space-x-2">
            {index > 0 && (
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
            
            {breadcrumb.isActive ? (
              <span className="font-medium text-gray-900" aria-current="page">
                {breadcrumb.label}
              </span>
            ) : (
              <Link
                href={breadcrumb.href}
                className="font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                {breadcrumb.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
