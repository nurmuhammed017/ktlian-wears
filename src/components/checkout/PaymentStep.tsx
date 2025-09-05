'use client';

import { useState, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { usePayment } from '@/contexts/PaymentContext';
import { CheckoutFormData } from '@/lib/validation/checkout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface PaymentStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

export default function PaymentStep({ form }: PaymentStepProps) {
  const { register, setValue, watch } = form;
  const stripe = useStripe();
  const elements = useElements();
  const { state, createPaymentIntent } = usePayment();
  
  const [message, setMessage] = useState<string | null>(null);
  const [paymentInitialized, setPaymentInitialized] = useState(false);

  const paymentMethodType = watch('paymentMethodType');
  const savePaymentMethod = watch('savePaymentMethod');

  // Initialize payment when Stripe is ready
  useEffect(() => {
    if (stripe && elements && !paymentInitialized) {
      // For now, we'll create a mock order ID since we're in the checkout flow
      // In a real implementation, you'd create the order first or pass it as a prop
      const mockOrderId = 'temp-order-id';
      const mockAmount = 100; // This should come from order summary
      
      createPaymentIntent(mockOrderId, mockAmount)
        .then(() => {
          setPaymentInitialized(true);
        })
        .catch((error) => {
          console.error('Failed to initialize payment:', error);
          setMessage('Failed to initialize payment. Please try again.');
        });
    }
  }, [stripe, elements, paymentInitialized, createPaymentIntent]);

  // Handle payment success
  useEffect(() => {
    if (state.paymentStatus === 'succeeded') {
      setMessage('Payment succeeded!');
      // Mark payment fields as valid for form validation
      setValue('cardNumber', 'validated');
      setValue('cardExpiryMonth', 'validated');
      setValue('cardExpiryYear', 'validated');
      setValue('cardCvc', 'validated');
      setValue('cardName', 'validated');
    }
  }, [state.paymentStatus, setValue]);

  // Handle payment errors
  useEffect(() => {
    if (state.error) {
      setMessage(state.error);
    }
  }, [state.error]);

  const handlePaymentMethodChange = (type: 'card' | 'paypal') => {
    setValue('paymentMethodType', type);
    setMessage(null);
  };

  const handleSavePaymentMethodChange = (save: boolean) => {
    setValue('savePaymentMethod', save);
  };

  // Show loading state while Stripe is initializing
  if (!stripe || !elements || !paymentInitialized) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Payment Information</h2>
          <p className="mt-1 text-sm text-gray-600">
            Loading secure payment form...
          </p>
        </div>
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Payment Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Complete your payment securely with Stripe.
        </p>
      </div>

      {/* Payment Method Selection */}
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
              checked={paymentMethodType === 'card'}
              onChange={() => handlePaymentMethodChange('card')}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
            />
            <label className="ml-3 block text-sm font-medium text-gray-700">
              Credit/Debit Card
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              {...register('paymentMethodType')}
              value="paypal"
              checked={paymentMethodType === 'paypal'}
              onChange={() => handlePaymentMethodChange('paypal')}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
            />
            <label className="ml-3 block text-sm font-medium text-gray-700">
              PayPal
            </label>
          </div>
        </div>
      </div>

      {/* Payment Element */}
      {paymentMethodType === 'card' && (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <PaymentElement 
            options={{
              layout: 'tabs',
              fields: {
                billingDetails: {
                  name: 'auto',
                  email: 'auto',
                  phone: 'auto',
                  address: 'auto',
                },
              },
            }}
          />
        </div>
      )}

      {/* PayPal Placeholder */}
      {paymentMethodType === 'paypal' && (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-6">
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.543-.676c-.95-1.08-2.754-1.414-4.96-1.414H8.89c-.524 0-.968.382-1.05.9L6.2 19.04h4.676c.524 0 .968-.382 1.05-.9l1.12-7.106h2.19c4.298 0 7.664-1.747 8.647-6.797.03-.149.054-.294.077-.437.292-1.867-.002-3.137-1.012-4.287z"/>
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">PayPal Integration</h3>
            <p className="mt-1 text-sm text-gray-500">
              PayPal payment integration is coming soon. Please use a credit/debit card for now.
            </p>
          </div>
        </div>
      )}

      {/* Error/Success Messages */}
      {message && (
        <div className={`p-4 rounded-md ${
          state.paymentStatus === 'succeeded' 
            ? 'bg-green-50 border border-green-200 text-green-800' 
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <div className="flex">
            <div className="flex-shrink-0">
              {state.paymentStatus === 'succeeded' ? (
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Save Payment Method */}
      <div className="flex items-center">
        <input
          type="checkbox"
          {...register('savePaymentMethod')}
          checked={savePaymentMethod}
          onChange={(e) => handleSavePaymentMethodChange(e.target.checked)}
          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
        />
        <label className="ml-2 block text-sm text-gray-900">
          Save payment method for future purchases
        </label>
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Secure Payment</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Your payment information is encrypted and processed securely by Stripe. 
                We never store your card details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}