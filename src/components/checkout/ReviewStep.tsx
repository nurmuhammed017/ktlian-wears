'use client';

import Image from 'next/image';
import { UseFormReturn } from 'react-hook-form';
import { CheckoutFormData } from '@/lib/validation/checkout';
import { useCart } from '@/hooks/useCart';
import { generateOrderSummary } from '@/lib/utils/order-calculations';
import { formatCurrency } from '@/lib/utils/order-calculations';

interface ReviewStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

export default function ReviewStep({ form }: ReviewStepProps) {
  const { cart } = useCart();
  const { watch } = form;

  const formData = watch();
  const orderSummary = generateOrderSummary(cart.items, formData.shippingOptionId);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Review Your Order</h2>
        <p className="mt-1 text-sm text-gray-600">
          Please review your order details before proceeding to payment.
        </p>
      </div>

      {/* Order Items */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Order Items</h3>
        <div className="space-y-3">
          {cart.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden">
                  {item.product.images && item.product.images[0] ? (
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                  {item.variant && (
                    <p className="text-xs text-gray-500">{item.variant.name}</p>
                  )}
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {formatCurrency((item.variant?.price || Number(item.product.price)) * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Billing Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Billing Information</h3>
        <div className="text-sm text-gray-600">
          <p>{formData.billingFirstName} {formData.billingLastName}</p>
          <p>{formData.billingEmail}</p>
          {formData.billingPhone && <p>{formData.billingPhone}</p>}
          {formData.billingCompany && <p>{formData.billingCompany}</p>}
          <p>{formData.billingAddress1}</p>
          {formData.billingAddress2 && <p>{formData.billingAddress2}</p>}
          <p>{formData.billingCity}, {formData.billingState} {formData.billingPostalCode}</p>
          <p>{formData.billingCountry}</p>
        </div>
      </div>

      {/* Shipping Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Shipping Information</h3>
        <div className="text-sm text-gray-600">
          {formData.useSameAddressForShipping ? (
            <p className="text-gray-500 italic">Same as billing address</p>
          ) : (
            <>
              <p>{formData.shippingFirstName} {formData.shippingLastName}</p>
              {formData.shippingCompany && <p>{formData.shippingCompany}</p>}
              <p>{formData.shippingAddress1}</p>
              {formData.shippingAddress2 && <p>{formData.shippingAddress2}</p>}
              <p>{formData.shippingCity}, {formData.shippingState} {formData.shippingPostalCode}</p>
              <p>{formData.shippingCountry}</p>
              {formData.shippingPhone && <p>{formData.shippingPhone}</p>}
            </>
          )}
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Payment Method</h3>
        <div className="text-sm text-gray-600">
          {formData.paymentMethodType === 'card' ? (
            <div>
              <p>Credit or Debit Card</p>
              {formData.cardName && <p>Cardholder: {formData.cardName}</p>}
              {formData.savePaymentMethod && (
                <p className="text-green-600">✓ Save payment method for future use</p>
              )}
            </div>
          ) : (
            <p>PayPal</p>
          )}
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="text-gray-900">{formatCurrency(orderSummary.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping:</span>
            <span className="text-gray-900">{formatCurrency(orderSummary.shipping)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax:</span>
            <span className="text-gray-900">{formatCurrency(orderSummary.tax)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2 flex justify-between">
            <span className="font-medium text-gray-900">Total:</span>
            <span className="font-medium text-gray-900">{formatCurrency(orderSummary.total)}</span>
          </div>
        </div>
      </div>

      {/* Additional Options */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Additional Options</h3>
        <div className="space-y-2 text-sm text-gray-600">
          {formData.saveAddresses && (
            <p>✓ Save addresses for future use</p>
          )}
          {formData.notes && (
            <div>
              <p className="font-medium">Order Notes:</p>
              <p className="italic">{formData.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Important Information</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                By placing this order, you agree to our terms and conditions. 
                Your payment will be processed securely through Stripe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
