# Database Setup Guide

This directory contains the database configuration for the Ktlian Wears e-commerce system using Neon.com and Drizzle ORM.

## Setup Instructions

### 1. Create Neon Database

1. Go to [neon.com](https://neon.com) and create an account
2. Create a new project
3. Copy the connection string from your project dashboard

### 2. Environment Variables

Create a `.env.local` file in the root directory with:

```env
DATABASE_URL="your-neon-connection-string-here"
```

### 3. Initialize Database

Run the following command to create the database tables:

```bash
npm run db:setup
```

## Simplified Database Schema

The database has been simplified to include only the essential tables for a basic e-commerce store:

### Users Table

- `id`: UUID (Primary Key)
- `email`: VARCHAR(255) - Unique email address
- `password`: VARCHAR(255) - Hashed password
- `firstName`: VARCHAR(100) - Optional first name
- `lastName`: VARCHAR(100) - Optional last name
- `phone`: VARCHAR(20) - Optional phone number
- `createdAt`: TIMESTAMP - Account creation date
- `updatedAt`: TIMESTAMP - Last update date

### Products Table

- `id`: UUID (Primary Key)
- `name`: VARCHAR(255) - Product name
- `description`: TEXT - Product description
- `price`: DECIMAL(10,2) - Product price
- `originalPrice`: DECIMAL(10,2) - Original price for discounts
- `images`: JSONB - Array of product image URLs
- `category`: VARCHAR(100) - Product category
- `slug`: VARCHAR(255) - SEO-friendly URL slug
- `inStock`: BOOLEAN - Stock availability
- `tags`: JSONB - Array of product tags
- `rating`: DECIMAL(3,2) - Product rating
- `reviewCount`: INTEGER - Number of reviews
- `variants`: JSONB - Product variants (sizes, colors, etc.)
- `createdAt`: TIMESTAMP - Creation date
- `updatedAt`: TIMESTAMP - Last update date

### Orders Table

- `id`: UUID (Primary Key)
- `userId`: UUID - Foreign key to users table
- `orderNumber`: VARCHAR(50) - Human-readable order number
- `status`: VARCHAR(50) - Order status (pending, processing, shipped, delivered, cancelled)
- `subtotal`: DECIMAL(10,2) - Order subtotal
- `tax`: DECIMAL(10,2) - Tax amount
- `shipping`: DECIMAL(10,2) - Shipping cost
- `total`: DECIMAL(10,2) - Total order amount
- `currency`: VARCHAR(3) - Currency code (default: USD)
- `shippingAddress`: JSONB - Shipping address data
- `billingAddress`: JSONB - Billing address data
- `notes`: TEXT - Order notes
- `metadata`: JSONB - Additional order data
- `createdAt`: TIMESTAMP - Order creation date
- `updatedAt`: TIMESTAMP - Last update date

### Order Items Table

- `id`: UUID (Primary Key)
- `orderId`: UUID - Foreign key to orders table
- `productId`: UUID - Foreign key to products table
- `quantity`: INTEGER - Item quantity
- `unitPrice`: DECIMAL(10,2) - Unit price at time of purchase
- `totalPrice`: DECIMAL(10,2) - Total price for this item
- `variantName`: VARCHAR(255) - Selected variant name
- `productSnapshot`: JSONB - Product data snapshot at purchase time
- `createdAt`: TIMESTAMP - Creation date

### Payments Table

- `id`: UUID (Primary Key)
- `orderId`: UUID - Foreign key to orders table
- `provider`: VARCHAR(50) - Payment provider (stripe, paypal, etc.)
- `providerPaymentId`: VARCHAR(255) - External payment ID
- `amount`: DECIMAL(10,2) - Payment amount
- `currency`: VARCHAR(3) - Currency code
- `status`: VARCHAR(50) - Payment status (pending, succeeded, failed, cancelled)
- `paymentIntent`: VARCHAR(255) - Payment intent for processing
- `paymentMethod`: JSONB - Payment method information
- `metadata`: JSONB - Additional payment data
- `createdAt`: TIMESTAMP - Payment creation date
- `updatedAt`: TIMESTAMP - Last update date

## Available Scripts

- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run db:setup` - Initialize database tables
- `npm run db:seed` - Seed database with sample products

## Database Queries

The `queries.ts` file contains all database operations:

### User Operations

- `createUser()` - Create new user
- `getUserById()` - Get user by ID
- `getUserByEmail()` - Get user by email
- `updateUser()` - Update user information
- `deleteUser()` - Delete user account

### Product Operations

- `createProduct()` - Create new product
- `getProductById()` - Get product by ID
- `getProductBySlug()` - Get product by slug
- `getProducts()` - Get all products with pagination
- `getProductsByCategory()` - Get products by category
- `searchProducts()` - Search products by name/description
- `updateProduct()` - Update product information
- `deleteProduct()` - Delete product

### Order Operations

- `createOrder()` - Create new order with items
- `getOrderById()` - Get order by ID
- `getOrderWithDetails()` - Get order with items and payments
- `getOrdersByUserId()` - Get user's orders
- `updateOrderStatus()` - Update order status
- `getOrderByOrderNumber()` - Get order by order number

### Payment Operations

- `createPayment()` - Create new payment
- `getPaymentById()` - Get payment by ID
- `getPaymentsByOrderId()` - Get payments for an order
- `updatePaymentStatus()` - Update payment status
- `getPaymentByProviderId()` - Get payment by provider ID

## Usage Example

```typescript
import { createUser, getProductBySlug, createOrder } from "@/lib/db/queries";

// Create a new user
const user = await createUser({
  email: "user@example.com",
  password: "hashedPassword",
  firstName: "John",
  lastName: "Doe",
});

// Get a product
const product = await getProductBySlug("classic-white-t-shirt");

// Create an order
const order = await createOrder({
  userId: user.id,
  orderNumber: "ORD-1234567890-ABC123",
  subtotal: "29.99",
  tax: "2.99",
  shipping: "5.99",
  total: "38.97",
  shippingAddress: {
    firstName: "John",
    lastName: "Doe",
    address1: "123 Main St",
    city: "New York",
    state: "NY",
    postalCode: "10001",
    country: "US"
  }
}, [{
  productId: product.id,
  quantity: 1,
  unitPrice: "29.99",
  totalPrice: "29.99",
  variantName: "Medium"
}]);
```

## Schema Simplification

The database has been simplified by removing:
- **Sessions table** - Using JWT tokens instead
- **Product Variants table** - Variants stored as JSON in products table
- **Payment Methods table** - Payment info stored directly in payments table
- **Addresses table** - Address data stored directly in orders table

This reduces complexity while maintaining all essential e-commerce functionality.
