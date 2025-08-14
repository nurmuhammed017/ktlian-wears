'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/product/ProductCard';

// Mock data - Exact products from the image
const allProducts = [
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
    name: 'Abla Said Yes Oversized T-Shirt',
    price: 24.99,
    image: '/assets/2.png', // White t-shirt with "abla said" in red text
    category: 'T-Shirts',
    slug: 'abla-said-yes-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '3',
    name: 'BIL Oversized T-Shirt',
    price: 24.99,
    image: '/assets/3.png', // White t-shirt with ".bil." in black text
    category: 'T-Shirts',
    slug: 'bil-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '4',
    name: 'bilest.92 Oversized T-Shirt',
    price: 24.99,
    image: '/assets/4.png', // Black t-shirt with "BILIM INNOVATION EST. 1992" logo
    category: 'T-Shirts',
    slug: 'bilest-92-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '5',
    name: 'Bilim Oversized T-Shirt',
    price: 24.99,
    image: '/assets/1.png', // White t-shirt with "BILIM" in blue text
    category: 'T-Shirts',
    slug: 'bilim-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '6',
    name: 'Born Ktlian Oversized T-Shirt',
    price: 24.99,
    image: '/assets/2.png', // White t-shirt with "KTLIAN" in black text
    category: 'T-Shirts',
    slug: 'born-ktlian-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '7',
    name: 'Green BILIM T-shirt',
    price: 24.99,
    image: '/assets/3.png', // Dark green t-shirt with "BILIM" in yellow text
    category: 'T-Shirts',
    slug: 'green-bilim-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '8',
    name: 'Key To Life Oversized T-Shirt',
    price: 24.99,
    image: '/assets/4.png', // White t-shirt with "KEY TO LIFE" in black text
    category: 'T-Shirts',
    slug: 'key-to-life-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '9',
    name: 'Lyceum Oversized T-Shirt',
    price: 24.99,
    image: '/assets/1.png', // White t-shirt with "Lyceum" in purple text
    category: 'T-Shirts',
    slug: 'lyceum-oversized-tshirt',
    hasStickerBonus: true,
    isSoldOut: true
  },
  {
    id: '10',
    name: 'Premium Sticker Pack',
    price: 2.70,
    image: '/assets/2.png', // Sticker pack with "HAYIRLISI", "BIL", "LYCEUM", "KTL", "BILIM"
    category: 'Stickers',
    slug: 'premium-sticker-pack',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '11',
    name: 'Premium Sticker Pack2',
    price: 2.00,
    image: '/assets/3.png', // Sticker pack with globe, "proud to be ktlian", "KTL Vibes", barcode
    category: 'Stickers',
    slug: 'premium-sticker-pack2',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '12',
    name: 'Sticker Pack Abi edition. Buy One T-shirt, get one StickerPack FOR FREE!',
    price: 0.00,
    image: '/assets/4.png', // Sticker pack with "abi said yes" and other phrases
    category: 'Stickers',
    slug: 'sticker-pack-abi-edition',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '13',
    name: 'Sticker Pack Abla edition. Buy One T-shirt, get one StickerPack FOR FREE!',
    price: 0.00,
    image: '/assets/1.png', // Sticker pack with "abla said yes" and other phrases
    category: 'Stickers',
    slug: 'sticker-pack-abla-edition',
    hasStickerBonus: false,
    isSoldOut: true
  },
  {
    id: '14',
    name: 'Zhuregimde KTL Black',
    price: 24.99,
    image: '/assets/2.png', // Young man wearing black t-shirt with white graphic
    category: 'T-Shirts',
    slug: 'zhuregimde-ktl-black',
    hasStickerBonus: true,
    isSoldOut: false
  },
  {
    id: '15',
    name: 'Zhuregimde KTL White',
    price: 24.99,
    image: '/assets/3.png', // Young man wearing white t-shirt with black graphic
    category: 'T-Shirts',
    slug: 'zhuregimde-ktl-white',
    hasStickerBonus: true,
    isSoldOut: false
  }
];

const categories = ['All', 'T-Shirts', 'Stickers'];
const priceRanges = [
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 - $50', min: 25, max: 50 },
  { label: 'Over $50', min: 50, max: Infinity }
];

export default function ProductsPage() {
  // State for filters
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle category selection
  const handleCategoryChange = (category: string) => {
    if (category === 'All') {
      setSelectedCategories(['All']);
    } else {
      setSelectedCategories(prev => {
        const withoutAll = prev.filter(c => c !== 'All');
        if (prev.includes(category)) {
          const newSelection = withoutAll.filter(c => c !== category);
          return newSelection.length === 0 ? ['All'] : newSelection;
        } else {
          return [...withoutAll, category];
        }
      });
    }
  };

  // Handle price range selection
  const handlePriceRangeChange = (index: number) => {
    setSelectedPriceRanges(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (!selectedCategories.includes('All')) {
      filtered = filtered.filter(product =>
        selectedCategories.includes(product.category)
      );
    }

    // Price range filter
    if (selectedPriceRanges.length > 0) {
      filtered = filtered.filter(product =>
        selectedPriceRanges.some(rangeIndex => {
          const range = priceRanges[rangeIndex];
          return product.price >= range.min && product.price <= range.max;
        })
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low-high':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'newest-first':
        filtered = [...filtered].sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
      case 'best-selling':
        // Mock sorting - in real app this would be based on sales data
        filtered = [...filtered].sort((a, b) => (b.isSoldOut ? 0 : 1) - (a.isSoldOut ? 0 : 1));
        break;
      default:
        // Featured - keep original order
        break;
    }

    return filtered;
  }, [selectedCategories, selectedPriceRanges, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="mt-2 text-gray-600">Discover our collection of KTLIAN WEARS t-shirts and sticker packs. T-Shirts include FREE sticker packs!</p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            🎉 FREE Sticker Pack with T-Shirts!
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              
              {/* Search */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Search</h4>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
              
              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryChange(category)}
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <label key={index} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes(index)}
                        onChange={() => handlePriceRangeChange(index)}
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Sort By</h4>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="newest-first">Newest First</option>
                  <option value="best-selling">Best Selling</option>
                </select>
              </div>

              {/* Results count */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Showing {filteredProducts.length} of {allProducts.length} products
                </p>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategories(['All']);
                    setSelectedPriceRanges([]);
                    setSearchQuery('');
                    setSortBy('featured');
                  }}
                  className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {filteredProducts.map((product) => (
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

                {/* Pagination */}
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center space-x-2">
                    <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                      Previous
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-white bg-purple-600 border border-purple-600 rounded-md">
                      1
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                      Next
                    </button>
                  </nav>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 