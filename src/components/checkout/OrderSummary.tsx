'use client';

import Image from 'next/image';
import { CartItem } from '@/types';
import { formatCurrency } from '@/lib/utils/order-calculations';

interface OrderSummaryProps {
  summary: {
    subtotal: number;
    tax: number;
    shipping: number;
    total: number;
    currency: string;
    itemCount: number;
    shippingOptions?: Array<Record<string, unknown>>;
  };
  items: CartItem[];
}

export default function OrderSummary({ summary, items }: OrderSummaryProps) {
  if (!summary) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
        <div className="text-center text-gray-500">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
      
      {/* Cart Items */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-16 h-16">
              {item.product.images && item.product.images[0] ? (
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 rounded-md flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {item.product.name}
              </h3>
              {item.variant && (
                <p className="text-xs text-gray-500">{item.variant.name}</p>
              )}
              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {formatCurrency((item.variant?.price || Number(item.product.price)) * item.quantity)}
              </p>
              {item.product.originalPrice && Number(item.product.originalPrice) > (item.variant?.price || Number(item.product.price)) && (
                <p className="text-xs text-gray-500 line-through">
                  {formatCurrency(Number(item.product.originalPrice) * item.quantity)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-gray-200 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-gray-900">{formatCurrency(summary.subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="text-gray-900">{formatCurrency(summary.shipping)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="text-gray-900">{formatCurrency(summary.tax)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-3 flex justify-between">
          <span className="text-base font-medium text-gray-900">Total</span>
          <span className="text-base font-medium text-gray-900">{formatCurrency(summary.total)}</span>
        </div>
      </div>

      {/* Shipping Options */}
      {summary.shippingOptions && summary.shippingOptions.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Shipping Options</h3>
          <div className="space-y-2">
                            {summary.shippingOptions?.map((option: Record<string, unknown>, index) => (
              <div key={option.id as string || index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="text-sm font-medium text-gray-900">{option.name as string}</p>
                  <p className="text-xs text-gray-500">{option.estimatedDays as string}</p>
                  {(option.description as string) && (
                    <p className="text-xs text-gray-500">{option.description as string}</p>
                  )}
                </div>
                <p className="text-sm font-medium text-gray-900">{formatCurrency(option.price as number)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Promo Code */}
      <div className="mt-6">
        <label htmlFor="promoCode" className="block text-sm font-medium text-gray-700 mb-2">
          Promo Code
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            id="promoCode"
            placeholder="Enter promo code"
            className="flex-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-purple-600 bg-white border border-purple-600 rounded-md hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Security Badge */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span>Secure Checkout</span>
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>SSL Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
