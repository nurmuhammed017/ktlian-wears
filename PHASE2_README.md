# Phase 2: Payment Integration

This document outlines the implementation of Phase 2 of the Checkout & Payment Processing system for the Ktlian Wears e-commerce platform.

## 🎯 Overview

Phase 2 implements comprehensive payment processing using Stripe, including payment intents, webhook handling, payment method management, and client-side payment integration.

## 🔧 Stripe Integration

### Configuration

**Environment Variables Required:**
```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Key Features

- **Payment Intents** - Secure payment processing
- **Webhook Handling** - Real-time payment status updates
- **Payment Methods** - Save and reuse payment methods
- **Customer Management** - Stripe customer integration
- **Error Handling** - Comprehensive error management

## 📊 API Endpoints

### Payment Processing

#### `POST /api/payments`
- **Purpose**: Create payment intent for order
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "orderId": "uuid",
    "paymentMethodType": "card|paypal",
    "savePaymentMethod": false,
    "returnUrl": "https://example.com/return"
  }
  ```
- **Response**: Payment intent with client secret

#### `POST /api/payments/confirm`
- **Purpose**: Confirm payment intent
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "paymentIntentId": "pi_...",
    "paymentMethodId": "pm_...",
    "returnUrl": "https://example.com/return"
  }
  ```

#### `GET /api/payments/confirm`
- **Purpose**: Get payment status
- **Query Parameters**: `payment_intent_id`
- **Authentication**: Required

#### `POST /api/payments/webhook`
- **Purpose**: Stripe webhook endpoint
- **Headers**: `stripe-signature`
- **Handles Events**:
  - `payment_intent.succeeded`
  - `payment_intent.payment_failed`
  - `payment_intent.canceled`
  - `payment_method.attached`

### Payment Methods Management

#### `GET /api/payment-methods`
- **Purpose**: Get user's saved payment methods
- **Authentication**: Required

#### `POST /api/payment-methods`
- **Purpose**: Create new payment method
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "type": "card|paypal",
    "card": {
      "number": "4242424242424242",
      "exp_month": 12,
      "exp_year": 2025,
      "cvc": "123"
    },
    "billing_details": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "isDefault": false
  }
  ```

#### `GET /api/payment-methods/[id]`
- **Purpose**: Get specific payment method
- **Authentication**: Required

#### `PATCH /api/payment-methods/[id]`
- **Purpose**: Update payment method
- **Authentication**: Required

#### `DELETE /api/payment-methods/[id]`
- **Purpose**: Delete payment method
- **Authentication**: Required

## 🗄️ Database Integration

### Payment Records

The system creates payment records in the database that sync with Stripe:

```sql
-- Payments table tracks all transactions
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  order_id UUID REFERENCES orders(id),
  payment_method_id UUID REFERENCES payment_methods(id),
  provider VARCHAR(50) NOT NULL, -- 'stripe'
  provider_payment_id VARCHAR(255) NOT NULL, -- Stripe payment intent ID
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) NOT NULL,
  status VARCHAR(50) NOT NULL, -- 'pending', 'succeeded', 'failed', 'cancelled'
  payment_intent VARCHAR(255),
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Payment Methods

```sql
-- Payment methods table for saved cards
CREATE TABLE payment_methods (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  type VARCHAR(50) NOT NULL, -- 'card', 'paypal'
  provider VARCHAR(50) NOT NULL, -- 'stripe'
  provider_id VARCHAR(255) NOT NULL, -- Stripe payment method ID
  last4 VARCHAR(4),
  brand VARCHAR(50), -- 'visa', 'mastercard'
  expiry_month INTEGER,
  expiry_year INTEGER,
  is_default BOOLEAN DEFAULT false,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🔄 Payment Flow

### 1. Order Creation
```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant D as Database
    participant S as Stripe

    C->>A: POST /api/orders
    A->>D: Create order
    A->>C: Return order with ID
```

### 2. Payment Intent Creation
```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant S as Stripe
    participant D as Database

    C->>A: POST /api/payments
    A->>S: Create payment intent
    S->>A: Return client secret
    A->>D: Create payment record
    A->>C: Return payment intent data
```

### 3. Payment Confirmation
```mermaid
sequenceDiagram
    participant C as Client
    participant S as Stripe
    participant A as API
    participant D as Database

    C->>S: confirmCardPayment(clientSecret)
    S->>C: Payment result
    C->>A: POST /api/payments/confirm
    A->>D: Update payment status
    A->>D: Update order status
```

### 4. Webhook Processing
```mermaid
sequenceDiagram
    participant S as Stripe
    participant A as API
    participant D as Database

    S->>A: POST /api/payments/webhook
    A->>A: Verify signature
    A->>D: Update payment status
    A->>D: Update order status
    A->>S: 200 OK
```

## 🛠️ Stripe Utilities

### Core Functions

- `createPaymentIntent()` - Create Stripe payment intent
- `confirmPaymentIntent()` - Confirm payment with Stripe
- `getOrCreateCustomer()` - Manage Stripe customers
- `createPaymentMethod()` - Create payment methods
- `attachPaymentMethodToCustomer()` - Link payment methods to customers
- `refundPayment()` - Process refunds
- `constructWebhookEvent()` - Verify webhook signatures

### Client-Side Integration

```typescript
// Initialize Stripe
const stripe = await loadStripe(publishableKey);

// Confirm payment
const { error, paymentIntent } = await stripe.confirmCardPayment(
  clientSecret,
  {
    payment_method: {
      card: elements.getElement('card'),
      billing_details: {
        name: 'John Doe',
      },
    },
  }
);
```

## 🔒 Security Features

### Webhook Security
- **Signature Verification** - All webhooks verified using Stripe signature
- **Event Validation** - Only process expected event types
- **Error Handling** - Graceful handling of webhook failures

### Payment Security
- **Client Secret** - Secure payment confirmation
- **PCI Compliance** - Stripe handles sensitive card data
- **3D Secure** - Automatic 3DS authentication support
- **Fraud Protection** - Stripe's built-in fraud detection

### Data Protection
- **Encryption** - All sensitive data encrypted
- **Access Control** - Users can only access their own data
- **Audit Trail** - Complete payment history tracking

## 🧪 Testing

### Test Cards

Use these Stripe test cards for testing:

```javascript
// Successful payments
'4242424242424242' // Visa
'4000056655665556' // Visa (debit)
'5555555555554444' // Mastercard
'2223003122003222' // Mastercard (2-series)

// Failed payments
'4000000000000002' // Declined
'4000000000009995' // Insufficient funds
'4000000000009987' // Lost card
'4000000000009979' // Stolen card

// 3D Secure authentication
'4000002500003155' // Requires authentication
'4000002760003184' // Requires authentication
```

### Webhook Testing

1. **Local Testing**:
   ```bash
   # Install Stripe CLI
   stripe listen --forward-to localhost:3000/api/payments/webhook
   ```

2. **Production Testing**:
   - Use Stripe Dashboard webhook settings
   - Configure endpoint URL
   - Select events to listen for

## 📱 Frontend Integration

### Payment Context

```typescript
// Use payment context
const { state, createPaymentIntent, confirmPayment } = usePayment();

// Create payment intent
await createPaymentIntent(orderId, amount);

// Confirm payment
await confirmPayment(paymentMethodId);
```

### Form Validation

```typescript
// Use validation schemas
import { checkoutFormSchema } from '@/lib/validation/checkout';

const form = useForm({
  resolver: zodResolver(checkoutFormSchema),
  defaultValues: {
    paymentMethodType: 'card',
    useSameAddressForShipping: true,
  },
});
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install stripe @stripe/stripe-js react-hook-form @hookform/resolvers
```

### 2. Configure Environment Variables

```env
# .env.local
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 3. Set Up Webhooks

```bash
# Local development
stripe listen --forward-to localhost:3000/api/payments/webhook

# Production
# Configure in Stripe Dashboard
```

### 4. Test Payment Flow

```bash
# Test payment intent creation
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -H "Cookie: session=your_session_token" \
  -d '{
    "orderId": "order_uuid",
    "paymentMethodType": "card"
  }'
```

## 🔄 Webhook Events Handled

| Event | Action |
|-------|--------|
| `payment_intent.succeeded` | Update payment status, process order |
| `payment_intent.payment_failed` | Update payment status, reset order |
| `payment_intent.canceled` | Update payment status, reset order |
| `payment_method.attached` | Sync payment method to database |

## 📊 Payment Status Mapping

| Stripe Status | Database Status | Order Status |
|---------------|-----------------|--------------|
| `requires_payment_method` | `pending` | `pending` |
| `requires_confirmation` | `pending` | `pending` |
| `requires_action` | `pending` | `pending` |
| `processing` | `processing` | `processing` |
| `requires_capture` | `pending` | `pending` |
| `canceled` | `cancelled` | `pending` |
| `succeeded` | `succeeded` | `processing` |

## 🎯 Next Steps (Phase 3)

Phase 2 provides the payment infrastructure for:

1. **Frontend Checkout Forms** - Multi-step checkout UI
2. **Payment Method Management** - Saved cards interface
3. **Order Confirmation** - Success/failure pages
4. **Email Notifications** - Payment confirmations

## 📚 Additional Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe React Components](https://stripe.com/docs/stripe-js/react)
- [Webhook Best Practices](https://stripe.com/docs/webhooks/best-practices)
- [Payment Intents Guide](https://stripe.com/docs/payments/payment-intents)

---

**Phase 2 Status**: ✅ Complete  
**Next Phase**: Frontend Checkout Flow
