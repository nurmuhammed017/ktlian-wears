import { CartItem } from '@/types';

// Format currency for display
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

// Calculate subtotal from cart items
export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const price = item.variant?.price || item.product.price;
    return total + (Number(price) * item.quantity);
  }, 0);
}

// Calculate tax based on subtotal and state
export function calculateTax(subtotal: number, state?: string): { amount: number; rate: number } {
  // Default tax rate (8%)
  const defaultRate = 0.08;
  
  // State-specific tax rates (simplified)
  const stateTaxRates: Record<string, number> = {
    'CA': 0.085,
    'NY': 0.08,
    'TX': 0.0625,
    'FL': 0.06,
    'WA': 0.065,
  };
  
  const rate = state ? (stateTaxRates[state] || defaultRate) : defaultRate;
  const amount = subtotal * rate;
  
  return { amount, rate };
}

// Calculate shipping cost
export function calculateShipping(subtotal: number, shippingOptionId: string, _items: CartItem[]): number {
  // Free shipping over $100
  if (subtotal >= 100) {
    return 0;
  }
  
  // Shipping options
  const shippingOptions: Record<string, number> = {
    'standard': 5.99,
    'express': 12.99,
    'overnight': 24.99,
  };
  
  return shippingOptions[shippingOptionId] || shippingOptions.standard;
}

// Calculate order total
export function calculateOrderTotal(
  items: CartItem[],
  shippingOptionId: string = 'standard',
  state?: string
): {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: string;
} {
  const subtotal = calculateSubtotal(items);
  const taxRate = calculateTax(subtotal, state);
  const shipping = calculateShipping(subtotal, shippingOptionId, items);
  const total = subtotal + taxRate.amount + shipping;
  
  return {
    subtotal,
    tax: taxRate.amount,
    shipping,
    total,
    currency: 'USD',
  };
}

// Generate order summary for display
export function generateOrderSummary(
  items: CartItem[],
  shippingOptionId: string = 'standard',
  state?: string
) {
  return calculateOrderTotal(items, shippingOptionId, state);
}

// Get shipping options
export function getShippingOptions(): Array<{
  id: string;
  name: string;
  price: number;
  estimatedDays: string;
}> {
  return [
    {
      id: 'standard',
      name: 'Standard Shipping',
      price: 5.99,
      estimatedDays: '5-7 business days',
    },
    {
      id: 'express',
      name: 'Express Shipping',
      price: 12.99,
      estimatedDays: '2-3 business days',
    },
    {
      id: 'overnight',
      name: 'Overnight Shipping',
      price: 24.99,
      estimatedDays: '1 business day',
    },
  ];
}

// Check if order qualifies for free shipping
export function qualifiesForFreeShipping(subtotal: number): boolean {
  return subtotal >= 100;
}

// Get amount needed for free shipping
export function getAmountForFreeShipping(subtotal: number): number {
  return Math.max(0, 100 - subtotal);
}
