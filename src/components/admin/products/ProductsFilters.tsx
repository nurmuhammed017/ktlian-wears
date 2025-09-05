'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/hooks/useProducts';

interface ProductsFiltersProps {
  products: Product[];
  onFilterChange: (filters: {
    search?: string;
    category?: string;
    inStock?: boolean;
    sortBy?: 'name' | 'price' | 'rating' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
  }) => void;
  loading?: boolean;
}

export default function ProductsFilters({ products, onFilterChange, loading }: ProductsFiltersProps) {
  const [localFilters, setLocalFilters] = useState({
    search: '',
    category: '',
    inStock: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });

  // Debounce search input
  const [searchDebounce, setSearchDebounce] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchDebounce(localFilters.search);
    }, 300);
    return () => clearTimeout(timer);
  }, [localFilters.search]);

  const handleFilterUpdate = useCallback((updates: Partial<typeof localFilters>) => {
    const newFilters = { ...localFilters, ...updates };
    setLocalFilters(newFilters);
    
    // Convert to the format expected by the parent
    const convertedFilters: Parameters<typeof onFilterChange>[0] = {
      search: newFilters.search || undefined,
      category: newFilters.category || undefined,
      inStock: newFilters.inStock === '' ? undefined : newFilters.inStock === 'true',
      sortBy: newFilters.sortBy as 'name' | 'price' | 'rating' | 'createdAt',
      sortOrder: newFilters.sortOrder as 'asc' | 'desc'
    };

    // Only update parent for non-search filters (search is handled by debounce)
    if (!('search' in updates)) {
      onFilterChange(convertedFilters);
    } else if ('search' in updates) {
      // For search, update parent immediately with debounced value
      onFilterChange({ ...convertedFilters, search: updates.search });
    }
  }, [localFilters, onFilterChange]);

  // Update parent when debounced search changes
  useEffect(() => {
    handleFilterUpdate({ search: searchDebounce });
  }, [searchDebounce, handleFilterUpdate]);

  const clearFilters = () => {
    const defaultFilters = {
      search: '',
      category: '',
      inStock: '',
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setLocalFilters(defaultFilters);
    onFilterChange({
      search: undefined,
      category: undefined,
      inStock: undefined,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    });
  };

  // Get unique categories from products
  const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean))).sort();

  const hasActiveFilters = localFilters.search || localFilters.category || localFilters.inStock || 
    localFilters.sortBy !== 'createdAt' || localFilters.sortOrder !== 'desc';

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Filters & Search</h3>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-purple-600 hover:text-purple-800 font-medium"
              disabled={loading}
            >
              Clear All
            </button>
          )}
        </div>
      </div>
      
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Search Products
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                id="search"
                placeholder="Search by name or description..."
                value={localFilters.search}
                onChange={(e) => setLocalFilters(prev => ({ ...prev, search: e.target.value }))}
                disabled={loading}
                className="block w-full pl-10 pr-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
              />
              {localFilters.search && (
                <button
                  onClick={() => setLocalFilters(prev => ({ ...prev, search: '' }))}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <svg className="h-4 w-4 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              id="category"
              value={localFilters.category}
              onChange={(e) => handleFilterUpdate({ category: e.target.value })}
              disabled={loading}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Stock Status */}
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
              Stock Status
            </label>
            <select
              id="stock"
              value={localFilters.inStock}
              onChange={(e) => handleFilterUpdate({ inStock: e.target.value })}
              disabled={loading}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            >
              <option value="">All Products</option>
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sort"
              value={`${localFilters.sortBy}-${localFilters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-');
                handleFilterUpdate({ sortBy, sortOrder });
              }}
              disabled={loading}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="price-asc">Price Low to High</option>
              <option value="price-desc">Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-500">Active filters:</span>
            {localFilters.search && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                Search: &quot;{localFilters.search}&quot;
                <button
                  onClick={() => setLocalFilters(prev => ({ ...prev, search: '' }))}
                  className="ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full text-purple-400 hover:text-purple-600"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {localFilters.category && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Category: {localFilters.category}
                <button
                  onClick={() => handleFilterUpdate({ category: '' })}
                  className="ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full text-blue-400 hover:text-blue-600"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {localFilters.inStock && (
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                localFilters.inStock === 'true' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {localFilters.inStock === 'true' ? 'In Stock' : 'Out of Stock'}
                <button
                  onClick={() => handleFilterUpdate({ inStock: '' })}
                  className={`ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full ${
                    localFilters.inStock === 'true' ? 'text-green-400 hover:text-green-600' : 'text-red-400 hover:text-red-600'
                  }`}
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
