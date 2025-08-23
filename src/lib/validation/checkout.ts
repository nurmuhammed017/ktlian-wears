import { z } from 'zod';

// Address validation schema
export const addressSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  company: z.string().max(255).optional(),
  address1: z.string().min(1, 'Address is required').max(255),
  address2: z.string().max(255).optional(),
  city: z.string().min(1, 'City is required').max(100),
  state: z.string().min(1, 'State is required').max(100),
  postalCode: z.string().min(1, 'Postal code is required').max(20),
  country: z.string().min(1, 'Country is required').max(100),
  phone: z.string().max(20).optional(),
});

// Payment method validation schema
export const paymentMethodSchema = z.object({
  type: z.enum(['card', 'paypal']),
  cardNumber: z.string().min(13, 'Invalid card number').max(19).optional(),
  cardExpiryMonth: z.string().min(1, 'Expiry month is required').optional(),
  cardExpiryYear: z.string().min(1, 'Expiry year is required').optional(),
  cardCvc: z.string().min(3, 'CVC is required').max(4).optional(),
  cardName: z.string().min(1, 'Cardholder name is required').optional(),
  savePaymentMethod: z.boolean().default(false),
});

// Complete checkout form validation schema
export const checkoutFormSchema = z.object({
  // Billing information
  billingFirstName: z.string().min(1, 'First name is required').max(100),
  billingLastName: z.string().min(1, 'Last name is required').max(100),
  billingEmail: z.string().email('Invalid email address'),
  billingPhone: z.string().max(20).optional(),
  billingCompany: z.string().max(255).optional(),
  billingAddress1: z.string().min(1, 'Address is required').max(255),
  billingAddress2: z.string().max(255).optional(),
  billingCity: z.string().min(1, 'City is required').max(100),
  billingState: z.string().min(1, 'State is required').max(100),
  billingPostalCode: z.string().min(1, 'Postal code is required').max(20),
  billingCountry: z.string().min(1, 'Country is required').max(100),

  // Shipping information
  shippingFirstName: z.string().min(1, 'First name is required').max(100),
  shippingLastName: z.string().min(1, 'Last name is required').max(100),
  shippingCompany: z.string().max(255).optional(),
  shippingAddress1: z.string().min(1, 'Address is required').max(255),
  shippingAddress2: z.string().max(255).optional(),
  shippingCity: z.string().min(1, 'City is required').max(100),
  shippingState: z.string().min(1, 'State is required').max(100),
  shippingPostalCode: z.string().min(1, 'Postal code is required').max(20),
  shippingCountry: z.string().min(1, 'Country is required').max(100),
  shippingPhone: z.string().max(20).optional(),

  // Payment information
  paymentMethodType: z.enum(['card', 'paypal']),
  cardNumber: z.string().optional(),
  cardExpiryMonth: z.string().optional(),
  cardExpiryYear: z.string().optional(),
  cardCvc: z.string().optional(),
  cardName: z.string().optional(),

  // Order information
  useSameAddressForShipping: z.boolean().default(true),
  savePaymentMethod: z.boolean().default(false),
  saveAddresses: z.boolean().default(false),
  notes: z.string().max(500).optional(),
  shippingOptionId: z.string().min(1, 'Shipping option is required'),
}).refine((data) => {
  // If using same address for shipping, copy billing to shipping
  if (data.useSameAddressForShipping) {
    return true;
  }
  return true;
}).refine((data) => {
  // Validate card details if payment method is card
  if (data.paymentMethodType === 'card') {
    if (!data.cardNumber || !data.cardExpiryMonth || !data.cardExpiryYear || !data.cardCvc || !data.cardName) {
      return false;
    }
  }
  return true;
}, {
  message: 'Card details are required for card payments',
  path: ['cardNumber'],
});

// Type for the checkout form data
export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

// Address form schema (for individual address forms)
export const addressFormSchema = z.object({
  type: z.enum(['billing', 'shipping']),
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  company: z.string().max(255).optional(),
  address1: z.string().min(1, 'Address is required').max(255),
  address2: z.string().max(255).optional(),
  city: z.string().min(1, 'City is required').max(100),
  state: z.string().min(1, 'State is required').max(100),
  postalCode: z.string().min(1, 'Postal code is required').max(20),
  country: z.string().min(1, 'Country is required').max(100),
  phone: z.string().max(20).optional(),
  isDefault: z.boolean().default(false),
});

// Payment method form schema
export const paymentMethodFormSchema = z.object({
  type: z.enum(['card', 'paypal']),
  cardNumber: z.string().min(13, 'Invalid card number').max(19).optional(),
  cardExpiryMonth: z.string().min(1, 'Expiry month is required').optional(),
  cardExpiryYear: z.string().min(1, 'Expiry year is required').optional(),
  cardCvc: z.string().min(3, 'CVC is required').max(4).optional(),
  cardName: z.string().min(1, 'Cardholder name is required').optional(),
  billingDetails: z.object({
    name: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.object({
      line1: z.string().optional(),
      line2: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postal_code: z.string().optional(),
      country: z.string().optional(),
    }).optional(),
  }).optional(),
  isDefault: z.boolean().default(false),
}).refine((data) => {
  // Validate card details if type is card
  if (data.type === 'card') {
    if (!data.cardNumber || !data.cardExpiryMonth || !data.cardExpiryYear || !data.cardCvc || !data.cardName) {
      return false;
    }
  }
  return true;
}, {
  message: 'Card details are required for card payments',
  path: ['cardNumber'],
});

// Order creation schema
export const orderCreationSchema = z.object({
  items: z.array(z.object({
    productId: z.string().uuid(),
    variantId: z.string().uuid().optional(),
    quantity: z.number().int().positive().max(999),
  })).min(1, 'Order must contain at least one item'),
  billingAddressId: z.string().uuid().optional(),
  shippingAddressId: z.string().uuid().optional(),
  paymentMethodId: z.string().uuid().optional(),
  notes: z.string().optional(),
  useSameAddressForShipping: z.boolean().default(true),
  shippingOptionId: z.string().min(1, 'Shipping option is required'),
});

// Payment intent creation schema
export const paymentIntentSchema = z.object({
  orderId: z.string().uuid(),
  paymentMethodType: z.enum(['card', 'paypal']).default('card'),
  savePaymentMethod: z.boolean().default(false),
  returnUrl: z.string().url().optional(),
});

// Payment confirmation schema
export const paymentConfirmationSchema = z.object({
  paymentIntentId: z.string(),
  paymentMethodId: z.string().optional(),
  returnUrl: z.string().url().optional(),
});

// Utility functions for validation
export function validateCardNumber(cardNumber: string): boolean {
  // Luhn algorithm for card number validation
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  
  let sum = 0;
  let isEven = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
}

export function validateExpiryDate(month: string, year: string): boolean {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  
  const expMonth = parseInt(month);
  const expYear = parseInt(year);
  
  if (expYear < currentYear) return false;
  if (expYear === currentYear && expMonth < currentMonth) return false;
  if (expMonth < 1 || expMonth > 12) return false;
  
  return true;
}

export function validateCvc(cvc: string): boolean {
  return /^\d{3,4}$/.test(cvc);
}

// Error message helpers
export const validationMessages = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  cardNumber: 'Please enter a valid card number',
  expiryDate: 'Please enter a valid expiry date',
  cvc: 'Please enter a valid CVC',
  postalCode: 'Please enter a valid postal code',
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be no more than ${max} characters`,
  invalidFormat: 'Invalid format',
};
