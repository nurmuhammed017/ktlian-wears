'use client';

import Link from 'next/link';
import { useCartTotalQuantity } from '@/contexts/CartContext';

export default function CartIcon() {
  const itemCount = useCartTotalQuantity();

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center p-2 text-gray-700 hover:text-purple-600 transition-colors"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
      </svg>
      
      {/* Cart Badge */}
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-purple-600 rounded-full min-w-[20px] h-5">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
      
      <span className="sr-only">Cart ({itemCount} items)</span>
    </Link>
  );
}
