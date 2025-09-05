'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '../product/ProductCard';
import { useProducts } from '@/hooks/useProducts';

interface FeaturedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  slug: string;
  hasStickerBonus: boolean;
  isSoldOut: boolean;
}

export default function FeaturedProducts() {
  const [featuredProducts, setFeaturedProducts] = useState<FeaturedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch featured products from database
  const { products, loading: productsLoading, error: productsError } = useProducts({
    limit: 8, // Show first 8 products as featured
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });

  useEffect(() => {
    if (products && products.length > 0) {
      // Transform API products to match ProductCard props
      const transformedProducts = products.map(product => ({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: product.images[0] || '/assets/1.png',
        category: product.category || 'Unknown',
        slug: product.slug,
        hasStickerBonus: product.tags.includes('sticker-bonus'),
        isSoldOut: !product.inStock
      }));
      
      setFeaturedProducts(transformedProducts);
      setLoading(false);
    } else if (productsError) {
      setError(productsError);
      setLoading(false);
    } else if (!productsLoading && products.length === 0) {
      setError('No products found');
      setLoading(false);
    }
  }, [products, productsLoading, productsError]);

  // Show loading state
  if (loading || productsLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our collection of KTLIAN WEARS t-shirts and sticker packs. T-Shirts include FREE sticker packs!
            </p>
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              🎉 FREE Sticker Pack with T-Shirts!
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our collection of KTLIAN WEARS t-shirts and sticker packs. T-Shirts include FREE sticker packs!
            </p>
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              🎉 FREE Sticker Pack with T-Shirts!
            </div>
          </div>

          <div className="text-center py-12">
            <p className="text-red-500 text-lg mb-4">Error loading products: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our collection of KTLIAN WEARS t-shirts and sticker packs. T-Shirts include FREE sticker packs!
          </p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            🎉 FREE Sticker Pack with T-Shirts!
          </div>
        </div>

        {featuredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  slug={product.slug}
                  hasStickerBonus={product.hasStickerBonus}
                  isSoldOut={product.isSoldOut}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-2 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
              >
                View All Products
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No featured products available at the moment.</p>
            <Link
              href="/products"
              className="mt-4 inline-flex items-center justify-center px-8 py-2 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
} 