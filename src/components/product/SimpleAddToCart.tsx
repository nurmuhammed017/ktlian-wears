'use client';

import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import type { Product } from '@/hooks/useProducts';

interface SimpleAddToCartProps {
  product: Product;
  className?: string;
}

export default function SimpleAddToCart({ product, className = '' }: SimpleAddToCartProps) {
  const { addItem, getItemQuantity } = useCart();
  const { showSuccess, showError } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  // Check if product is in stock
  const isOutOfStock = !product.inStock;

  // Get current quantity in cart
  const currentQuantityInCart = getItemQuantity(product.id);

  // Handle quantity change
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  // Convert Product type to match CartContext expectations
  const adaptProductForCart = (product: Product) => {
    return {
      ...product,
      description: product.description || null,
      originalPrice: product.originalPrice || null,
      images: product.images || null,
      category: product.category || null,
      inStock: product.inStock ?? true,
      rating: product.rating || null,
      createdAt: new Date(product.createdAt),
      updatedAt: new Date(product.updatedAt),
    };
  };

  // Handle add to cart
  const handleAddToCart = async () => {
    if (isOutOfStock) {
      showError('This product is currently out of stock');
      return;
    }

    if (quantity < 1) {
      showError('Please select a valid quantity');
      return;
    }

    setIsAdding(true);

    try {
      // Add item to cart with adapted product
      const adaptedProduct = adaptProductForCart(product);
      addItem(adaptedProduct, undefined, quantity);

      // Show success message
      const message = currentQuantityInCart > 0 
        ? `Updated quantity! Now ${currentQuantityInCart + quantity} in cart`
        : `Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`;
      
      showSuccess(message);

      // Reset quantity to 1 after adding
      setQuantity(1);

    } catch (error) {
      console.error('Error adding to cart:', error);
      showError('Failed to add item to cart. Please try again.');
    } finally {
      setIsAdding(false);
    }
  };

  // Handle increment quantity
  const incrementQuantity = () => {
    handleQuantityChange(quantity + 1);
  };

  // Handle decrement quantity
  const decrementQuantity = () => {
    handleQuantityChange(quantity - 1);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Quantity Selector */}
      <div className="flex items-center space-x-4">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
          Quantity:
        </label>
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            type="button"
            onClick={decrementQuantity}
            disabled={quantity <= 1 || isOutOfStock}
            className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Decrease quantity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          
          <input
            id="quantity"
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            disabled={isOutOfStock}
            className="w-16 px-2 py-2 text-center border-0 focus:ring-0 focus:outline-none disabled:bg-gray-100"
          />
          
          <button
            type="button"
            onClick={incrementQuantity}
            disabled={quantity >= 10 || isOutOfStock}
            className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Increase quantity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stock Status */}
      {isOutOfStock && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span className="text-sm text-red-700 font-medium">This product is currently out of stock</span>
          </div>
        </div>
      )}

      {/* Current Cart Status */}
      {currentQuantityInCart > 0 && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
            <span className="text-sm text-blue-700">
              {currentQuantityInCart} {currentQuantityInCart === 1 ? 'item' : 'items'} already in cart
            </span>
          </div>
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={isOutOfStock || isAdding}
        className={`w-full py-3 px-6 rounded-md font-medium transition-all duration-200 ${
          isOutOfStock
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : isAdding
            ? 'bg-purple-400 text-white cursor-wait'
            : 'bg-purple-600 text-white hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2'
        }`}
      >
        {isAdding ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Adding to Cart...</span>
          </div>
        ) : isOutOfStock ? (
          'Out of Stock'
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
            <span>Add to Cart</span>
          </div>
        )}
      </button>

      {/* Quick Actions */}
      <div className="flex space-x-3">
        <button
          type="button"
          className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>Wishlist</span>
          </div>
        </button>
        
        <button
          type="button"
          className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
            <span>Share</span>
          </div>
        </button>
      </div>
    </div>
  );
}
