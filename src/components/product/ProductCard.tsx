'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
// import AddToCartButton from '@/components/cart/AddToCartButton'; // Temporarily disabled

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  slug: string;
  hasStickerBonus?: boolean;
  isSoldOut?: boolean;
}

export default function ProductCard({ id, name, price, image, category, slug, hasStickerBonus, isSoldOut }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Convert to Product type for cart integration - Temporarily commented out
  /*
  const product = {
    id,
    name,
    price: price.toString(), // Convert to string as per schema
    images: [image],
    description: `${name} - ${category}`,
    category,
    slug,
    inStock: !isSoldOut,
    originalPrice: null,
    tags: [],
    rating: null,
    reviewCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    metadata: {
      hasStickerBonus,
      slug
    }
  };
  */

  return (
    <div 
      className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="aspect-square relative overflow-hidden">
        <Link href={`/products/${slug}`}>
          <Image
            src={image}
            alt={name}
            fill
            className={`object-cover transition-transform duration-300 ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
          />
        </Link>
        
        {/* Quick Actions */}
        <div className={`absolute top-4 right-4 flex flex-col space-y-2 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <button className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
        </div>

        {/* Sold Out Badge */}
        {isSoldOut && (
          <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            Sold out
          </div>
        )}

        {/* Sticker Pack Bonus Badge */}
        {hasStickerBonus && !isSoldOut && (
          <div className="absolute bottom-4 left-4 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
            🎁 FREE Stickers!
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="text-sm text-gray-500 mb-1">{category}</div>
        <Link href={`/products/${slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-gray-600 transition-colors">
            {name}
          </h3>
        </Link>
        
        {/* Price */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xl font-bold text-gray-900">${price.toFixed(2)}</span>
          {price === 0 && (
            <span className="text-sm text-green-600 font-medium">FREE</span>
          )}
        </div>

        {/* Sticker Pack Bonus Info */}
        {hasStickerBonus && !isSoldOut && (
          <div className="mb-4 p-2 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center text-sm text-green-800">
              <span className="mr-2">🎉</span>
              <span className="font-medium">FREE Sticker Pack Included!</span>
            </div>
          </div>
        )}

        {/* Add to Cart Button - Temporarily Disabled for Deployment */}
        <button 
          className="w-full py-3 px-6 rounded-md font-medium bg-gray-400 text-gray-600 cursor-not-allowed"
          disabled
        >
          Coming Soon
        </button>
        {/* 
        <AddToCartButton 
          product={product}
          className="w-full"
        />
        */}
      </div>
    </div>
  );
} 