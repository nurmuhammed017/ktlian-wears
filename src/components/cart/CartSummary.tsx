'use client';

import { formatCurrency } from '@/lib/utils/order-calculations';

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
  onCheckout: () => void;
  isUpdating: boolean;
}

export default function CartSummary({ subtotal, itemCount, onCheckout, isUpdating }: CartSummaryProps) {
  // Calculate shipping and tax (these would come from actual calculations)
  const shipping = subtotal > 100 ? 0 : 5.99; // Free shipping over $100
  const tax = subtotal * 0.08; // 8% tax rate
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
      
      {/* Summary Details */}
      <div className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal ({itemCount} items)</span>
          <span className="text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="text-gray-900">
            {shipping === 0 ? (
              <span className="text-green-600">Free</span>
            ) : (
              formatCurrency(shipping)
            )}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="text-gray-900">{formatCurrency(tax)}</span>
        </div>
        
        {/* Free Shipping Notice */}
        {subtotal > 0 && subtotal < 100 && (
          <div className="text-sm text-green-600 bg-green-50 p-3 rounded-md">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Add {formatCurrency(100 - subtotal)} more for free shipping
            </div>
          </div>
        )}
        
        {/* Total */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between text-base font-medium">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">{formatCurrency(total)}</span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Including tax and shipping
          </p>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        onClick={onCheckout}
        disabled={itemCount === 0 || isUpdating}
        className="w-full mt-6 bg-purple-600 text-white py-3 px-4 rounded-md font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isUpdating ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Updating...
          </div>
        ) : (
          'Proceed to Checkout'
        )}
      </button>

      {/* Security Notice */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>Secure checkout</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center mb-2">We accept:</p>
        <div className="flex items-center justify-center space-x-2">
          <svg className="h-6 w-8 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
          <svg className="h-6 w-8 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
          <svg className="h-6 w-8 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
