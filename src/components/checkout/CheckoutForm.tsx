'use client';

import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { CheckoutFormData } from '@/lib/validation/checkout';
import { usePayment } from '@/contexts/PaymentContext';
import CheckoutStep from './CheckoutStep';
import BillingStep from './BillingStep';
import ShippingStep from './ShippingStep';
import PaymentStep from './PaymentStep';
import ReviewStep from './ReviewStep';

interface CheckoutFormProps {
  form: UseFormReturn<CheckoutFormData>;
  onSubmit: (data: CheckoutFormData) => Promise<void>;
  isLoading: boolean;
}

const steps = [
  {
    id: 'billing',
    title: 'Billing Information',
    description: 'Enter your billing details',
  },
  {
    id: 'shipping',
    title: 'Shipping Information',
    description: 'Enter your shipping address',
  },
  {
    id: 'payment',
    title: 'Payment Method',
    description: 'Choose your payment method',
  },
  {
    id: 'review',
    title: 'Review Order',
    description: 'Review your order details',
  },
];

export default function CheckoutForm({ form, onSubmit, isLoading }: CheckoutFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const { confirmPayment } = usePayment();

  const { handleSubmit, trigger, watch } = form;
  const useSameAddressForShipping = watch('useSameAddressForShipping');

  // Handle step navigation
  const goToStep = async (stepIndex: number) => {
    if (stepIndex < currentStep) {
      setCurrentStep(stepIndex);
      return;
    }

    // Validate current step before proceeding
    const isValid = await validateCurrentStep();
    if (isValid) {
      setCurrentStep(stepIndex);
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
    }
  };

  // Validate current step
  const validateCurrentStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const result = await trigger(fieldsToValidate);
    return result;
  };

  // Get fields to validate for each step
  const getFieldsForStep = (stepIndex: number): (keyof CheckoutFormData)[] => {
    switch (stepIndex) {
      case 0: // Billing
        return [
          'billingFirstName',
          'billingLastName',
          'billingEmail',
          'billingAddress1',
          'billingCity',
          'billingState',
          'billingPostalCode',
          'billingCountry',
        ];
      case 1: // Shipping
        if (useSameAddressForShipping) {
          return [];
        }
        return [
          'shippingFirstName',
          'shippingLastName',
          'shippingAddress1',
          'shippingCity',
          'shippingState',
          'shippingPostalCode',
          'shippingCountry',
        ];
      case 2: // Payment
        return [
          'paymentMethodType',
          'cardNumber',
          'cardExpiryMonth',
          'cardExpiryYear',
          'cardCvc',
          'cardName',
        ];
      case 3: // Review
        return [];
      default:
        return [];
    }
  };

  // Handle form submission
  const handleFormSubmit = async (data: CheckoutFormData) => {
    // Validate all steps before submission
    const isValid = await trigger();
    if (isValid) {
      // If we're on the payment step, confirm payment first
      if (currentStep === 2) {
        try {
          await confirmPayment();
          // Payment successful, proceed with order creation
          await onSubmit(data);
        } catch (error) {
          console.error('Payment failed:', error);
          // Payment failed, don't proceed with order creation
          return;
        }
      } else {
        // For other steps, just proceed normally
        await onSubmit(data);
      }
    }
  };

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <BillingStep form={form} />;
      case 1:
        return <ShippingStep form={form} />;
      case 2:
        return <PaymentStep form={form} />;
      case 3:
        return <ReviewStep form={form} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Step Indicators */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <CheckoutStep
              key={step.id}
              step={step}
              index={index}
              isActive={index === currentStep}
              isCompleted={completedSteps.includes(index)}
              onClick={() => goToStep(index)}
            />
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="px-6 py-6">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => goToStep(currentStep - 1)}
              disabled={currentStep === 0}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <div className="flex items-center space-x-3">
              {currentStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToStep(currentStep + 1)}
                  className="px-6 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Processing...' : 'Place Order'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
