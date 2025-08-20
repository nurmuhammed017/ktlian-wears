# 🛒 Cart Management System

## Overview

The Cart Management System provides a complete shopping cart experience with persistent storage, real-time updates, and seamless integration with the checkout process.

## 🏗️ Architecture

### Core Components

1. **CartContext** (`src/contexts/CartContext.tsx`)
   - Global state management for cart data
   - LocalStorage persistence
   - Real-time cart calculations

2. **Cart Page** (`src/app/cart/page.tsx`)
   - Main cart interface
   - Item management and quantity controls
   - Order summary and checkout flow

3. **Cart Components**
   - `CartItem.tsx` - Individual cart item display
   - `CartSummary.tsx` - Order totals and checkout button
   - `AddToCartButton.tsx` - Product page add to cart functionality
   - `CartIcon.tsx` - Header cart icon with item count

## 🚀 Features

### ✅ Implemented Features

- **Persistent Cart Storage**
  - LocalStorage-based cart persistence
  - Automatic cart restoration on page reload
  - Cross-tab synchronization

- **Real-time Cart Management**
  - Add/remove items
  - Quantity updates
  - Cart calculations (subtotal, tax, shipping)
  - Stock validation

- **User Experience**
  - Visual cart badge with item count
  - Loading states and error handling
  - Success notifications
  - Empty cart state

- **Integration**
  - Seamless checkout flow
  - Product variant support
  - Responsive design

## 📁 File Structure

```
src/
├── contexts/
│   └── CartContext.tsx          # Cart state management
├── components/
│   └── cart/
│       ├── CartItem.tsx         # Individual cart item
│       ├── CartSummary.tsx      # Order summary
│       ├── AddToCartButton.tsx  # Add to cart button
│       └── CartIcon.tsx         # Header cart icon
├── app/
│   └── cart/
│       └── page.tsx             # Cart page
└── lib/
    └── utils/
        └── order-calculations.ts # Cart calculations
```

## 🔧 Usage

### Basic Cart Operations

```typescript
import { useCart } from '@/contexts/CartContext';

function MyComponent() {
  const { 
    addItem, 
    removeItem, 
    updateQuantity, 
    getSubtotal,
    getTotalQuantity 
  } = useCart();

  // Add item to cart
  addItem(product, variant, quantity);

  // Update quantity
  updateQuantity(itemId, newQuantity);

  // Remove item
  removeItem(itemId);

  // Get cart totals
  const subtotal = getSubtotal();
  const itemCount = getTotalQuantity();
}
```

### Add to Cart Button

```typescript
import AddToCartButton from '@/components/cart/AddToCartButton';

function ProductPage({ product }) {
  return (
    <AddToCartButton 
      product={product} 
      variant={selectedVariant}
      className="mt-4"
    />
  );
}
```

### Cart Icon in Header

```typescript
import CartIcon from '@/components/cart/CartIcon';

function Header() {
  return (
    <header>
      {/* Other header content */}
      <CartIcon />
    </header>
  );
}
```

## 🎯 Cart State Management

### State Structure

```typescript
interface CartState {
  items: CartItemWithProduct[];
  isLoading: boolean;
  error: string | null;
}

interface CartItemWithProduct extends CartItem {
  product: Product;
  variant?: ProductVariant;
}
```

### Available Actions

- `ADD_ITEM` - Add product to cart
- `UPDATE_QUANTITY` - Change item quantity
- `REMOVE_ITEM` - Remove item from cart
- `CLEAR_CART` - Empty entire cart
- `LOAD_CART` - Load cart from storage
- `SET_LOADING` - Set loading state
- `SET_ERROR` - Set error state

## 💰 Cart Calculations

### Pricing Logic

- **Subtotal**: Sum of (price × quantity) for all items
- **Tax**: State-based tax calculation (default 8%)
- **Shipping**: Free over $100, otherwise $5.99
- **Total**: Subtotal + Tax + Shipping

### Tax Rates by State

```typescript
const stateTaxRates = {
  'CA': 0.085, // California
  'NY': 0.08,  // New York
  'TX': 0.0625, // Texas
  'FL': 0.06,  // Florida
  'WA': 0.065, // Washington
};
```

## 🔄 Cart Persistence

### LocalStorage Structure

```json
{
  "cart": [
    {
      "id": "prod_1-var_1-1234567890",
      "productId": "prod_1",
      "variantId": "var_1",
      "quantity": 2,
      "product": { /* product data */ },
      "variant": { /* variant data */ }
    }
  ]
}
```

### Persistence Features

- **Automatic Save**: Cart saves on every change
- **Automatic Load**: Cart restores on app initialization
- **Error Handling**: Graceful fallback on storage errors
- **Cross-tab Sync**: Cart updates across browser tabs

## 🎨 UI Components

### Cart Page Layout

```
┌─────────────────────────────────────┐
│           Cart Header               │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────┐ ┌─────────────┐ │
│  │   Cart Items    │ │   Summary   │ │
│  │                 │ │             │ │
│  │ • Item 1        │ │ Subtotal    │ │
│  │ • Item 2        │ │ Shipping    │ │
│  │ • Item 3        │ │ Tax         │ │
│  │                 │ │ Total       │ │
│  │                 │ │             │ │
│  │                 │ │ [Checkout]  │ │
│  └─────────────────┘ └─────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

### Cart Item Component

- Product image and details
- Quantity controls (+/-)
- Price calculations
- Remove button
- Loading states

### Cart Summary Component

- Order breakdown
- Free shipping indicator
- Checkout button
- Security badges
- Payment method icons

## 🧪 Testing

### Manual Testing Checklist

- [ ] Add items to cart from product pages
- [ ] Update quantities in cart
- [ ] Remove items from cart
- [ ] Cart persistence across page reloads
- [ ] Cart badge updates correctly
- [ ] Empty cart state displays properly
- [ ] Checkout flow integration
- [ ] Mobile responsiveness

### Test Data

Run the product seeding script to populate test data:

```bash
npm run db:seed
```

This creates 4 sample products with variants for testing.

## 🔧 Configuration

### Environment Variables

No additional environment variables required for cart functionality.

### Dependencies

- `react-hook-form` - Form management
- `@hookform/resolvers` - Form validation
- `zod` - Schema validation

## 🚀 Performance

### Optimizations

- **LocalStorage**: Fast client-side storage
- **Debounced Updates**: Prevents excessive re-renders
- **Memoized Calculations**: Efficient cart totals
- **Lazy Loading**: Components load on demand

### Memory Management

- Cart data is automatically cleaned up
- No memory leaks from event listeners
- Efficient state updates

## 🔒 Security

### Data Validation

- Product data validation on add
- Quantity limits (1-99)
- Price validation
- Stock checking

### XSS Prevention

- Sanitized product data
- Safe HTML rendering
- Input validation

## 📱 Mobile Experience

### Responsive Design

- Mobile-first cart layout
- Touch-friendly controls
- Swipe gestures for item removal
- Optimized for small screens

### Performance

- Fast loading on mobile devices
- Minimal data usage
- Offline cart persistence

## 🔄 Integration Points

### Checkout Flow

1. Cart → Checkout page
2. Order creation from cart items
3. Payment processing
4. Cart clearing on successful order

### Product Pages

- Add to cart functionality
- Variant selection
- Stock checking
- Success notifications

### Header Integration

- Cart icon with badge
- Real-time item count
- Quick cart access

## 🎯 Future Enhancements

### Planned Features

- [ ] Server-side cart sync
- [ ] Cart sharing
- [ ] Save for later
- [ ] Cart analytics
- [ ] Bulk operations
- [ ] Cart templates

### Potential Improvements

- [ ] Real-time stock updates
- [ ] Price change notifications
- [ ] Cart expiration
- [ ] Guest cart conversion
- [ ] Cart recovery emails

## 🐛 Troubleshooting

### Common Issues

1. **Cart not persisting**
   - Check localStorage permissions
   - Verify browser storage quota

2. **Cart calculations incorrect**
   - Verify product prices in database
   - Check tax rate configuration

3. **Cart icon not updating**
   - Ensure CartProvider is wrapping app
   - Check for console errors

### Debug Commands

```bash
# Check cart in localStorage
localStorage.getItem('cart')

# Clear cart
localStorage.removeItem('cart')

# Reset cart state
dispatch({ type: 'CLEAR_CART' })
```

## 📚 API Reference

### CartContext Methods

| Method | Description | Parameters |
|--------|-------------|------------|
| `addItem` | Add product to cart | `(product, variant?, quantity?)` |
| `updateQuantity` | Update item quantity | `(itemId, quantity)` |
| `removeItem` | Remove item from cart | `(itemId)` |
| `clearCart` | Empty entire cart | `()` |
| `getSubtotal` | Get cart subtotal | `()` |
| `getTotalQuantity` | Get total items | `()` |
| `isInCart` | Check if item in cart | `(productId, variantId?)` |

### Cart State

| Property | Type | Description |
|----------|------|-------------|
| `items` | `CartItemWithProduct[]` | Cart items with product data |
| `isLoading` | `boolean` | Loading state |
| `error` | `string \| null` | Error message |

---

**Cart Management System** - Complete shopping cart functionality with persistent storage and seamless checkout integration.
