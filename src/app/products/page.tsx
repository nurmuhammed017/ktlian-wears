'use client';

import { useState, useMemo, useEffect } from 'react';
import ProductCard from '@/components/product/ProductCard';
import { useProducts } from '@/hooks/useProducts';

// Categories and price ranges for filtering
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
  const [currentPage, setCurrentPage] = useState(1);

  // Convert local filters to API filters
  const apiFilters = useMemo(() => {
    const category = selectedCategories.includes('All') ? undefined : selectedCategories[0];
    
    let minPrice: number | undefined;
    let maxPrice: number | undefined;
    
    if (selectedPriceRanges.length > 0) {
      // Find the minimum of all selected ranges
      minPrice = Math.min(...selectedPriceRanges.map(i => priceRanges[i].min));
      // Find the maximum of all selected ranges (excluding Infinity)
      const maxValues = selectedPriceRanges.map(i => priceRanges[i].max).filter(max => max !== Infinity);
      maxPrice = maxValues.length > 0 ? Math.max(...maxValues) : undefined;
    }

    // Map sort options to API format
    let apiSortBy: 'name' | 'price' | 'rating' | 'createdAt' = 'createdAt';
    let sortOrder: 'asc' | 'desc' = 'desc';

    switch (sortBy) {
      case 'price-low-high':
        apiSortBy = 'price';
        sortOrder = 'asc';
        break;
      case 'price-high-low':
        apiSortBy = 'price';
        sortOrder = 'desc';
        break;
      case 'newest-first':
        apiSortBy = 'createdAt';
        sortOrder = 'desc';
        break;
      case 'best-selling':
        apiSortBy = 'rating';
        sortOrder = 'desc';
        break;
      default: // featured
        apiSortBy = 'createdAt';
        sortOrder = 'desc';
    }

    return {
      category,
      search: searchQuery || undefined,
      minPrice,
      maxPrice,
      sortBy: apiSortBy,
      sortOrder,
      page: currentPage,
      limit: 20
    };
  }, [selectedCategories, selectedPriceRanges, sortBy, searchQuery, currentPage]);

  // Use the products hook
  const { products, loading, error, pagination, refetch, fetchMore, hasMore } = useProducts(apiFilters);

  // Reset page when filters change
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [selectedCategories, selectedPriceRanges, sortBy, searchQuery, currentPage]);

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

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedCategories(['All']);
    setSelectedPriceRanges([]);
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (pagination && newPage >= 1 && newPage <= pagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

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
                {loading ? (
                  <p className="text-sm text-gray-600">Loading products...</p>
                ) : error ? (
                  <p className="text-sm text-red-600">Error loading products</p>
                ) : pagination ? (
                <p className="text-sm text-gray-600">
                    Showing {transformedProducts.length} of {pagination.total} products
                </p>
                ) : (
                  <p className="text-sm text-gray-600">No products found</p>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <p className="mt-4 text-gray-500 text-lg">Loading products...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 text-lg mb-4">Error loading products: {error}</p>
                <button
                  onClick={refetch}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : transformedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {transformedProducts.map((product) => (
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
                {pagination && pagination.totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center space-x-2">
                      <button 
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={!pagination.hasPreviousPage}
                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                      Previous
                    </button>
                      
                      {/* Page numbers */}
                      {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`px-3 py-2 text-sm font-medium rounded-md ${
                            pageNum === pagination.page
                              ? 'text-white bg-purple-600 border border-purple-600'
                              : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                    </button>
                      ))}
                      
                      <button 
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={!pagination.hasNextPage}
                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                      Next
                    </button>
                  </nav>
                </div>
                )}

                {/* Load More Button (alternative to pagination) */}
                {hasMore && (
                  <div className="mt-8 text-center">
                    <button
                      onClick={fetchMore}
                      className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                    >
                      Load More Products
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 