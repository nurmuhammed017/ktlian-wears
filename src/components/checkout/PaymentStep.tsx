'use client';

import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CheckoutFormData } from '@/lib/validation/checkout';

interface PaymentStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
};

export default function PaymentStep({ form }: PaymentStepProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    watch,
    formState: { errors },
  } = form;

  const paymentMethodType = watch('paymentMethodType');

  const handleCardChange = (event: any) => {
    if (event.error) {
      setCardError(event.error.message);
    } else {
      setCardError(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Payment Method</h2>
        <p className="mt-1 text-sm text-gray-600">
          Choose your payment method and enter your payment details.
        </p>
      </div>

      {/* Payment Method Type Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Payment Method *
        </label>
        <div className="space-y-3">
          <div className="flex items-center">
            <input
              type="radio"
              id="paymentMethodCard"
              value="card"
              {...register('paymentMethodType')}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
            />
            <label htmlFor="paymentMethodCard" className="ml-3 block text-sm text-gray-900">
              Credit or Debit Card
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="paymentMethodPaypal"
              value="paypal"
              {...register('paymentMethodType')}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
            />
            <label htmlFor="paymentMethodPaypal" className="ml-3 block text-sm text-gray-900">
              PayPal
            </label>
          </div>
        </div>
        {errors.paymentMethodType && (
          <p className="mt-1 text-sm text-red-600">{errors.paymentMethodType.message}</p>
        )}
      </div>

      {/* Card Payment Form */}
      {paymentMethodType === 'card' && (
        <div className="space-y-6">
          {/* Card Element */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Information *
            </label>
            <div className="border border-gray-300 rounded-md p-3 focus-within:ring-2 focus-within:ring-purple-500 focus-within:border-purple-500">
              <CardElement
                options={cardElementOptions}
                onChange={handleCardChange}
              />
            </div>
            {cardError && (
              <p className="mt-1 text-sm text-red-600">{cardError}</p>
            )}
          </div>

          {/* Cardholder Name */}
          <div>
            <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">
              Cardholder Name *
            </label>
            <input
              type="text"
              id="cardName"
              {...register('cardName')}
              placeholder="Name as it appears on card"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.cardName && (
              <p className="mt-1 text-sm text-red-600">{errors.cardName.message}</p>
            )}
          </div>

          {/* Save Payment Method */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="savePaymentMethod"
              {...register('savePaymentMethod')}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
            />
            <label htmlFor="savePaymentMethod" className="ml-2 block text-sm text-gray-900">
              Save this payment method for future purchases
            </label>
          </div>
        </div>
      )}

      {/* PayPal Payment */}
      {paymentMethodType === 'paypal' && (
        <div className="bg-gray-50 rounded-md p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-8 w-8 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.067 8.478c.492.315.844.825.844 1.478 0 .653-.352 1.163-.844 1.478-.492.315-1.163.478-1.844.478H18.5v-2.956h-.067c-.681 0-1.352.163-1.844.478zM7.5 12.414V9.458h-.067c-.681 0-1.352.163-1.844.478-.492.315-.844.825-.844 1.478 0 .653.352 1.163.844 1.478.492.315 1.163.478 1.844.478H7.5z"/>
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">PayPal</h3>
              <p className="text-sm text-gray-600">
                You will be redirected to PayPal to complete your payment.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Secure Payment</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Your payment information is encrypted and secure. We use Stripe to process all payments.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Icons */}
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-500">We accept:</span>
        <div className="flex space-x-2">
          <svg className="h-8 w-12 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
          <svg className="h-8 w-12 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
          <svg className="h-8 w-12 text-gray-400" viewBox="0 0 48 32" fill="currentColor">
            <path d="M44 4H4C1.8 4 0 5.8 0 8v16c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
