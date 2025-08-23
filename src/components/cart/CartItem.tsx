'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';
import { formatCurrency } from '@/lib/utils/order-calculations';
import { ProductVariant } from '@/types';

interface CartItemProps {
  item: {
    id: string;
    quantity: number;
    variant?: ProductVariant;
    product: {
      id: string;
      name: string;
      price: string;
      originalPrice?: string | null;
      images?: string[] | null;
    };
  };
  isUpdating: boolean;
  setIsUpdating: (updating: boolean) => void;
}

export default function CartItem({ item, isUpdating, setIsUpdating }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  // const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const [isRemoving, setIsRemoving] = useState(false);

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setIsUpdating(true);
    // setLocalQuantity(newQuantity);
    
    try {
      updateQuantity(item.id, newQuantity);
    } catch (error) {
      console.error('Error updating quantity:', error);
      // setLocalQuantity(item.quantity); // Revert on error
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      removeItem(item.id);
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setIsRemoving(false);
    }
  };

  const price = item.product.price;
  const totalPrice = Number(price) * item.quantity;

  return (
    <div className="px-6 py-4 flex items-center space-x-4">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <div className="w-20 h-20 bg-gray-200 rounded-md overflow-hidden">
          {item.product.images && item.product.images[0] ? (
            <Image
              src={item.product.images[0]}
              alt={item.product.name}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 truncate">
          {item.product.name}
        </h3>
        {item.variant && (
          <p className="text-sm text-gray-500 mt-1">
            {item.variant.name}
          </p>
        )}
        <div className="flex items-center space-x-2 mt-1">
          <span className="text-sm font-medium text-gray-900">
            {formatCurrency(Number(price))}
          </span>
          {item.product.originalPrice && Number(item.product.originalPrice) > Number(price) && (
            <span className="text-sm text-gray-500 line-through">
              {formatCurrency(Number(item.product.originalPrice))}
            </span>
          )}
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={isUpdating || item.quantity <= 1}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        
        <span className="w-12 text-center text-sm font-medium text-gray-900">
          {isUpdating ? (
            <div className="animate-pulse bg-gray-200 h-4 rounded"></div>
          ) : (
            item.quantity
          )}
        </span>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={isUpdating}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Total Price */}
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">
          {formatCurrency(totalPrice)}
        </p>
        
        {/* Remove Button */}
        <button
          onClick={handleRemove}
          disabled={isRemoving}
          className="text-sm text-red-600 hover:text-red-800 mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRemoving ? 'Removing...' : 'Remove'}
        </button>
      </div>
    </div>
  );
}
