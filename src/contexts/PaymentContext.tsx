'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import type { Stripe, PaymentIntent, StripeElements } from '@stripe/stripe-js';
import { createElementsConfig } from '@/lib/payments/stripe';

// Types
interface PaymentState {
  stripe: Stripe | null;
  elements: StripeElements | null;
  paymentIntent: PaymentIntent | null;
  isLoading: boolean;
  error: string | null;
  clientSecret: string | null;
  orderId: string | null;
  paymentStatus: 'idle' | 'processing' | 'succeeded' | 'failed' | 'cancelled';
}

type PaymentAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_STRIPE'; payload: Stripe | null }
  | { type: 'SET_ELEMENTS'; payload: StripeElements | null }
  | { type: 'SET_PAYMENT_INTENT'; payload: PaymentIntent | null }
  | { type: 'SET_CLIENT_SECRET'; payload: string | null }
  | { type: 'SET_ORDER_ID'; payload: string | null }
  | { type: 'SET_PAYMENT_STATUS'; payload: PaymentState['paymentStatus'] }
  | { type: 'RESET_PAYMENT' };

// Initial state
const initialState: PaymentState = {
  stripe: null,
  elements: null,
  paymentIntent: null,
  isLoading: false,
  error: null,
  clientSecret: null,
  orderId: null,
  paymentStatus: 'idle',
};

// Reducer
function paymentReducer(state: PaymentState, action: PaymentAction): PaymentState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_STRIPE':
      return { ...state, stripe: action.payload };
    case 'SET_ELEMENTS':
      return { ...state, elements: action.payload };
    case 'SET_PAYMENT_INTENT':
      return { ...state, paymentIntent: action.payload };
    case 'SET_CLIENT_SECRET':
      return { ...state, clientSecret: action.payload };
    case 'SET_ORDER_ID':
      return { ...state, orderId: action.payload };
    case 'SET_PAYMENT_STATUS':
      return { ...state, paymentStatus: action.payload };
    case 'RESET_PAYMENT':
      return {
        ...initialState,
        stripe: state.stripe, // Keep Stripe instance
        elements: state.elements, // Keep Elements instance
      };
    default:
      return state;
  }
}

// Context
interface PaymentContextType {
  state: PaymentState;
  initializeStripe: () => Promise<void>;
  createPaymentIntent: (orderId: string, amount: number) => Promise<void>;
  confirmPayment: () => Promise<void>;
  resetPayment: () => void;
  setError: (error: string | null) => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

// Provider component
export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(paymentReducer, initialState);

  // Initialize Stripe
  const initializeStripe = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
      if (!publishableKey) {
        throw new Error('Stripe publishable key is not configured');
      }

      const stripe = await loadStripe(publishableKey);
      if (!stripe) {
        throw new Error('Failed to load Stripe');
      }

      dispatch({ type: 'SET_STRIPE', payload: stripe });
    } catch (error) {
      console.error('Error initializing Stripe:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to initialize payment system' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Create payment intent
  const createPaymentIntent = async (orderId: string, _amount: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'processing' });

      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          paymentMethodType: 'card',
          savePaymentMethod: false,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create payment intent');
      }

      const data = await response.json();
      
      dispatch({ type: 'SET_CLIENT_SECRET', payload: data.data.clientSecret });
      dispatch({ type: 'SET_ORDER_ID', payload: orderId });
      
      // Initialize Elements after getting client secret
      if (state.stripe && data.data.clientSecret) {
        const elements = state.stripe.elements(createElementsConfig(data.data.clientSecret));
        dispatch({ type: 'SET_ELEMENTS', payload: elements });
      }
      
    } catch (error) {
      console.error('Error creating payment intent:', error);
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Payment failed' });
      dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'failed' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Confirm payment
  const confirmPayment = async () => {
    if (!state.clientSecret || !state.stripe || !state.elements) {
      dispatch({ type: 'SET_ERROR', payload: 'Payment not initialized' });
      return;
    }

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'processing' });

      const { error, paymentIntent } = await state.stripe.confirmPayment({
        elements: state.elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
        },
        redirect: 'if_required',
      });

      if (error) {
        throw new Error(error.message || 'Payment confirmation failed');
      }

      if (paymentIntent) {
        dispatch({ type: 'SET_PAYMENT_INTENT', payload: paymentIntent });
        
        if (paymentIntent.status === 'succeeded') {
          dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'succeeded' });
        } else if (paymentIntent.status === 'requires_action') {
          // Handle 3D Secure authentication
          dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'processing' });
        } else {
          dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'failed' });
        }
      }
    } catch (error) {
      console.error('Error confirming payment:', error);
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Payment confirmation failed' });
      dispatch({ type: 'SET_PAYMENT_STATUS', payload: 'failed' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Reset payment state
  const resetPayment = () => {
    dispatch({ type: 'RESET_PAYMENT' });
  };

  // Set error
  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  // Initialize Stripe on mount
  useEffect(() => {
    initializeStripe();
  }, []);

  const value: PaymentContextType = {
    state,
    initializeStripe,
    createPaymentIntent,
    confirmPayment,
    resetPayment,
    setError,
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
}

// Hook to use payment context
export function usePayment() {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
}

// Hook to check if payment is processing
export function usePaymentProcessing() {
  const { state } = usePayment();
  return state.paymentStatus === 'processing' || state.isLoading;
}

// Hook to check if payment succeeded
export function usePaymentSuccess() {
  const { state } = usePayment();
  return state.paymentStatus === 'succeeded';
}

// Hook to check if payment failed
export function usePaymentError() {
  const { state } = usePayment();
  return state.error;
}
