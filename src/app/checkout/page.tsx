'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/contexts/AuthContext';
import { PaymentProvider } from '@/contexts/PaymentContext';
import { checkoutFormSchema, type CheckoutFormData } from '@/lib/validation/checkout';
import { generateOrderSummary } from '@/lib/utils/order-calculations';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import OrderSummary from '@/components/checkout/OrderSummary';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [orderSummary, setOrderSummary] = useState<any>(null);

  // Initialize form
  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      // Billing information
      billingFirstName: user?.firstName || '',
      billingLastName: user?.lastName || '',
      billingEmail: user?.email || '',
      billingPhone: user?.phone || '',
      billingCompany: '',
      billingAddress1: '',
      billingAddress2: '',
      billingCity: '',
      billingState: '',
      billingPostalCode: '',
      billingCountry: 'USA',

      // Shipping information
      shippingFirstName: user?.firstName || '',
      shippingLastName: user?.lastName || '',
      shippingCompany: '',
      shippingAddress1: '',
      shippingAddress2: '',
      shippingCity: '',
      shippingState: '',
      shippingPostalCode: '',
      shippingCountry: 'USA',
      shippingPhone: user?.phone || '',

      // Payment information
      paymentMethodType: 'card',
      cardNumber: '',
      cardExpiryMonth: '',
      cardExpiryYear: '',
      cardCvc: '',
      cardName: '',

      // Order information
      useSameAddressForShipping: true,
      savePaymentMethod: false,
      saveAddresses: false,
      notes: '',
      shippingOptionId: 'standard',
    },
  });

  // Check authentication and cart
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout');
      return;
    }

    if (!cart.items.length) {
      router.push('/cart');
      return;
    }

    // Generate order summary
    const summary = generateOrderSummary(cart.items, 'standard');
    setOrderSummary(summary);
    setIsLoading(false);
  }, [isAuthenticated, cart.items, router]);

  // Handle form submission
  const onSubmit = async (data: CheckoutFormData) => {
    try {
      setIsLoading(true);

      // Create order
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.items.map(item => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
          notes: data.notes,
          useSameAddressForShipping: data.useSameAddressForShipping,
          shippingOptionId: data.shippingOptionId,
        }),
      });

      if (!orderResponse.ok) {
        const errorData = await orderResponse.json();
        throw new Error(errorData.error || 'Failed to create order');
      }

      const orderData = await orderResponse.json();
      const order = orderData.data.order;

      // Redirect to payment page with order ID
      router.push(`/checkout/payment?orderId=${order.id}`);

    } catch (error) {
      console.error('Error creating order:', error);
      alert(error instanceof Error ? error.message : 'Failed to create order');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  if (!cart.items.length) {
    return null; // Will redirect to cart
  }

  return (
    <PaymentProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
            <p className="mt-2 text-gray-600">
              Complete your purchase securely
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <Elements stripe={stripePromise}>
                <CheckoutForm 
                  form={form} 
                  onSubmit={onSubmit}
                  isLoading={isLoading}
                />
              </Elements>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary 
                summary={orderSummary}
                items={cart.items}
              />
            </div>
          </div>
        </div>
      </div>
    </PaymentProvider>
  );
}
