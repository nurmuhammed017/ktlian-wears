// TODO: Fix Stripe integration and TypeScript errors after deployment
// Current issue: Multiple TypeScript errors with Stripe types

'use client';

import { UseFormReturn } from 'react-hook-form';
import { CheckoutFormData } from '@/lib/validation/checkout';

interface PaymentStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

export default function PaymentStep({ form }: PaymentStepProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Payment Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Payment processing is temporarily under maintenance.
        </p>
      </div>

      {/* Simplified Payment Method Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Payment Method
        </label>
        <div className="space-y-3">
          <div className="flex items-center">
            <input
              type="radio"
              {...register('paymentMethodType')}
              value="card"
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
            />
            <label className="ml-3 block text-sm font-medium text-gray-700">
              Credit/Debit Card
            </label>
          </div>
        </div>
      </div>

      {/* Placeholder for Card Details */}
      <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <p className="text-sm text-gray-600 text-center">
          Card payment processing is temporarily unavailable.
          <br />
          Please complete your order and we&apos;ll process payment separately.
        </p>
      </div>

      {/* Save Payment Method */}
      <div className="flex items-center">
        <input
          type="checkbox"
          {...register('savePaymentMethod')}
          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
        />
        <label className="ml-2 block text-sm text-gray-900">
          Save payment method for future purchases
        </label>
      </div>
    </div>
  );
}