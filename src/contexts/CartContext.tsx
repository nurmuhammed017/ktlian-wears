'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, Product, ProductVariant } from '@/types';

// Cart item interface
interface CartItemWithProduct extends CartItem {
  product: Product;
  variant?: ProductVariant;
}

// Cart state interface
interface CartState {
  items: CartItemWithProduct[];
  isLoading: boolean;
  error: string | null;
}

// Cart actions
type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; variant?: ProductVariant; quantity: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { itemId: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_CART'; payload: CartItemWithProduct[] }
  | { type: 'SYNC_CART'; payload: CartItemWithProduct[] };

// Initial state
const initialState: CartState = {
  items: [],
  isLoading: false,
  error: null,
};

// Cart reducer
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variant, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.productId === product.id && item.variantId === variant?.id
      );

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
        };
        return { ...state, items: updatedItems };
      } else {
        // Add new item
        const newItem: CartItemWithProduct = {
          id: `${product.id}-${variant?.id || 'base'}-${Date.now()}`,
          productId: product.id,
          variantId: variant?.id,
          quantity,
          product,
          variant,
        };
        return { ...state, items: [...state.items, newItem] };
      }
    }

    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== itemId),
        };
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      };
    }

    case 'REMOVE_ITEM': {
      const { itemId } = action.payload;
      return {
        ...state,
        items: state.items.filter(item => item.id !== itemId),
      };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [] };
    }

    case 'SET_LOADING': {
      return { ...state, isLoading: action.payload };
    }

    case 'SET_ERROR': {
      return { ...state, error: action.payload };
    }

    case 'LOAD_CART': {
      return { ...state, items: action.payload };
    }

    case 'SYNC_CART': {
      return { ...state, items: action.payload };
    }

    default:
      return state;
  }
}

// Cart context
interface CartContextType {
  cart: CartState;
  addItem: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getTotalQuantity: () => number;
  getSubtotal: () => number;
  isInCart: (productId: string, variantId?: string) => boolean;
  getItemQuantity: (productId: string, variantId?: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Cart provider component
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCartFromStorage = () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          dispatch({ type: 'LOAD_CART', payload: parsedCart });
        }
      } catch (error) {
        console.error('Error loading cart from storage:', error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load cart' });
      }
    };

    loadCartFromStorage();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(state.items));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }, [state.items]);

  // Add item to cart
  const addItem = (product: Product, variant?: ProductVariant, quantity: number = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, variant, quantity } });
  };

  // Update item quantity
  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  };

  // Remove item from cart
  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { itemId } });
  };

  // Clear entire cart
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Get total number of unique items
  const getItemCount = () => {
    return state.items.length;
  };

  // Get total quantity of all items
  const getTotalQuantity = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  // Calculate subtotal
  const getSubtotal = () => {
    return state.items.reduce((total, item) => {
      const price = item.variant?.price || item.product.price;
      return total + (Number(price) * item.quantity);
    }, 0);
  };

  // Check if item is in cart
  const isInCart = (productId: string, variantId?: string) => {
    return state.items.some(
      item => item.productId === productId && item.variantId === variantId
    );
  };

  // Get quantity of specific item
  const getItemQuantity = (productId: string, variantId?: string) => {
    const item = state.items.find(
      item => item.productId === productId && item.variantId === variantId
    );
    return item ? item.quantity : 0;
  };

  const value: CartContextType = {
    cart: state,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemCount,
    getTotalQuantity,
    getSubtotal,
    isInCart,
    getItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Hook to use cart context
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

// Hook to get cart item count for header
export function useCartItemCount() {
  const { getItemCount } = useCart();
  return getItemCount();
}

// Hook to get cart total quantity for header
export function useCartTotalQuantity() {
  const { getTotalQuantity } = useCart();
  return getTotalQuantity();
}
