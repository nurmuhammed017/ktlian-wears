# Phase 1: Database Schema & Backend Foundation

This document outlines the implementation of Phase 1 of the Checkout & Payment Processing system for the Ktlian Wears e-commerce platform.

## 🎯 Overview

Phase 1 establishes the foundational database schema and backend APIs needed for order management, address handling, and payment processing.

## 📊 Database Schema

### New Tables Created

1. **`products`** - Product catalog
2. **`product_variants`** - Product variations (size, color, etc.)
3. **`addresses`** - User billing and shipping addresses
4. **`payment_methods`** - Stored payment methods
5. **`orders`** - Order records
6. **`order_items`** - Individual items within orders
7. **`payments`** - Payment transaction records

### Key Features

- **UUID Primary Keys** - Secure, non-sequential identifiers
- **Proper Indexing** - Performance optimization for common queries
- **Foreign Key Constraints** - Data integrity
- **JSONB Fields** - Flexible metadata storage
- **Timestamps** - Audit trail with created_at/updated_at

## 🔧 API Endpoints

### Orders API

#### `GET /api/orders`

- **Purpose**: Retrieve user's order history
- **Authentication**: Required
- **Query Parameters**:
  - `page` (default: 1)
  - `limit` (default: 10)
- **Response**: Paginated list of orders

#### `POST /api/orders`

- **Purpose**: Create a new order
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "items": [
      {
        "productId": "uuid",
        "variantId": "uuid", // optional
        "quantity": 1
      }
    ],
    "billingAddressId": "uuid", // optional
    "shippingAddressId": "uuid", // optional
    "paymentMethodId": "uuid", // optional
    "notes": "string", // optional
    "useSameAddressForShipping": true
  }
  ```

#### `GET /api/orders/[id]`

- **Purpose**: Get specific order details
- **Authentication**: Required
- **Response**: Order with items and payment history

#### `PATCH /api/orders/[id]`

- **Purpose**: Update order status
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "status": "pending|processing|shipped|delivered|cancelled|refunded"
  }
  ```

#### `DELETE /api/orders/[id]`

- **Purpose**: Cancel order (pending orders only)
- **Authentication**: Required

### Addresses API

#### `GET /api/addresses`

- **Purpose**: Get user's addresses
- **Authentication**: Required
- **Query Parameters**: `type` (billing|shipping)

#### `POST /api/addresses`

- **Purpose**: Create new address
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "type": "billing|shipping",
    "firstName": "string",
    "lastName": "string",
    "company": "string", // optional
    "address1": "string",
    "address2": "string", // optional
    "city": "string",
    "state": "string",
    "postalCode": "string",
    "country": "string",
    "phone": "string", // optional
    "isDefault": false
  }
  ```

#### `GET /api/addresses/[id]`

- **Purpose**: Get specific address
- **Authentication**: Required

#### `PATCH /api/addresses/[id]`

- **Purpose**: Update address
- **Authentication**: Required

#### `DELETE /api/addresses/[id]`

- **Purpose**: Delete address
- **Authentication**: Required

## 🗄️ Database Queries

### Key Functions

- `createOrder()` - Create order with items in transaction
- `getOrderWithDetails()` - Get order with items and payments
- `getOrdersByUserId()` - Paginated user orders
- `updateOrderStatus()` - Update order status
- `createAddress()` - Create user address
- `setDefaultAddress()` - Set default address for type
- `generateOrderNumber()` - Generate unique order numbers
- `checkProductStock()` - Validate product availability

## 🧮 Order Calculations

### Utility Functions

- `calculateSubtotal()` - Calculate order subtotal
- `calculateTax()` - Calculate tax based on location
- `calculateShipping()` - Calculate shipping costs
- `calculateOrderTotal()` - Calculate final order total
- `validateOrderData()` - Validate order before processing

### Shipping Options

- **Standard**: $5.99 (3-5 business days)
- **Express**: $12.99 (1-2 business days)
- **Overnight**: $24.99 (Next business day)
- **Free**: $0 (Orders over $100)

### Tax Calculation

- **Default Rate**: 8%
- **State-Specific Rates**:
  - California: 8.5%
  - New York: 8%
  - Texas: 6.25%
  - Florida: 6%
  - Washington: 6.5%

## 🚀 Setup Instructions

### 1. Run Database Migrations

```bash
npm run db:migrate
```

This will:

- Create all new tables
- Add indexes for performance
- Add phone column to users table
- Seed sample products

### 2. Verify Database Setup

```bash
npm run db:test
```

### 3. Test API Endpoints

```bash
npm run api:test
```

## 📝 Environment Variables

Ensure your `.env.local` file includes:

```env
DATABASE_URL=your_neon_database_url
JWT_SECRET=your_jwt_secret
```

## 🔒 Security Features

- **Authentication Required** - All endpoints require valid session
- **User Ownership** - Users can only access their own data
- **Input Validation** - Zod schemas validate all inputs
- **SQL Injection Protection** - Parameterized queries
- **Rate Limiting** - Built-in protection (via existing middleware)

## 📊 Data Flow

1. **Order Creation**:

   - Validate cart items
   - Check stock availability
   - Calculate totals (subtotal, tax, shipping)
   - Create order and order items in transaction
   - Return order details

2. **Address Management**:

   - Create/update user addresses
   - Support billing and shipping types
   - Default address functionality
   - Address validation

3. **Order Management**:
   - View order history
   - Update order status
   - Cancel pending orders
   - Order details with items and payments

## 🧪 Testing

### Manual Testing

1. **Create Order**:

   ```bash
   curl -X POST http://localhost:3000/api/orders \
     -H "Content-Type: application/json" \
     -H "Cookie: session=your_session_token" \
     -d '{
       "items": [{"productId": "uuid", "quantity": 1}]
     }'
   ```

2. **Get Orders**:

   ```bash
   curl http://localhost:3000/api/orders \
     -H "Cookie: session=your_session_token"
   ```

3. **Create Address**:
   ```bash
   curl -X POST http://localhost:3000/api/addresses \
     -H "Content-Type: application/json" \
     -H "Cookie: session=your_session_token" \
     -d '{
       "type": "billing",
       "firstName": "John",
       "lastName": "Doe",
       "address1": "123 Main St",
       "city": "New York",
       "state": "NY",
       "postalCode": "10001",
       "country": "USA"
     }'
   ```

## 🔄 Next Steps (Phase 2)

Phase 1 provides the foundation for:

1. **Payment Integration** - Stripe/PayPal integration
2. **Frontend Checkout** - Multi-step checkout form
3. **Order Confirmation** - Success pages and emails
4. **Inventory Management** - Stock tracking and updates

## 📚 Additional Resources

- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Zod Validation](https://zod.dev/)

---

**Phase 1 Status**: ✅ Complete  
**Next Phase**: Payment Integration (Stripe)
