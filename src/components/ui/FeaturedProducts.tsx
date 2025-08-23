'use client';

import { useProductManagement } from '@/hooks/useProductManagement';
import ProductCard from '../product/ProductCard';

// Mock data - Exact products from the image
const featuredProducts = [
  {
    id: '1',
    name: 'Abi Said Yes Oversized T-Shirt',
    price: 24.99,
    image: '/assets/1.png', // White t-shirt with "abi yes" in blue text
    category: 'T-Shirts',
    slug: 'abi-said-yes-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '2',
    name: 'Born Ktlian Oversized T-Shirt',
    price: 24.99,
    image: '/assets/2.png', // White t-shirt with "KTLIAN" in black text
    category: 'T-Shirts',
    slug: 'born-ktlian-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '3',
    name: 'Key To Life Oversized T-Shirt',
    price: 24.99,
    image: '/assets/3.png', // White t-shirt with "KEY TO LIFE" in black text
    category: 'T-Shirts',
    slug: 'key-to-life-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '4',
    name: 'Premium Sticker Pack',
    price: 2.70,
    image: '/assets/4.png', // Sticker pack with "HAYIRLISI", "BIL", "LYCEUM", "KTL", "BILIM"
    category: 'Stickers',
    slug: 'premium-sticker-pack',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '5',
    name: 'Zhuregimde KTL Black',
    price: 24.99,
    image: '/assets/1.png', // Young man wearing black t-shirt with white graphic
    category: 'T-Shirts',
    slug: 'zhuregimde-ktl-black',
    hasStickerBonus: true,
    isSoldOut: false
  },
  {
    id: '6',
    name: 'Zhuregimde KTL White',
    price: 24.99,
    image: '/assets/2.png', // Young man wearing white t-shirt with black graphic
    category: 'T-Shirts',
    slug: 'zhuregimde-ktl-white',
    hasStickerBonus: true,
    isSoldOut: false
  },
  {
    id: '7',
    name: 'Sticker Pack Abi edition. Buy One T-shirt, get one StickerPack FOR FREE!',
    price: 0.00,
    image: '/assets/3.png', // Sticker pack with "abi said yes" and other phrases
    category: 'Stickers',
    slug: 'sticker-pack-abi-edition',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '8',
    name: 'Sticker Pack Abla edition. Buy One T-shirt, get one StickerPack FOR FREE!',
    price: 0.00,
    image: '/assets/4.png', // Sticker pack with "abla said yes" and other phrases
    category: 'Stickers',
    slug: 'sticker-pack-abla-edition',
    hasStickerBonus: false,
    isSoldOut: true
  }
];

export default function FeaturedProducts() {
  // Using static featured products instead of API call for now
  // const { products, isLoading } = useProductManagement();
  // const featuredProducts = products.slice(0, 8);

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
          <a
            href="/products"
            className="inline-flex items-center justify-center px-8 py-2 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
} 