'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/hooks/useProducts';

interface AdvancedFiltersProps {
  products: Product[];
  onFilterChange: (filters: {
    search?: string;
    category?: string;
    inStock?: boolean;
    minPrice?: number;
    maxPrice?: number;
    dateRange?: {
      start?: string;
      end?: string;
    };
    sortBy?: 'name' | 'price' | 'rating' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
  }) => void;
  loading?: boolean;
}

interface FilterPreset {
  id: string;
  name: string;
  icon: React.ReactNode;
  filters: Partial<Parameters<AdvancedFiltersProps['onFilterChange']>[0]>;
}

export default function AdvancedFilters({ products, onFilterChange, loading }: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localFilters, setLocalFilters] = useState({
    search: '',
    category: '',
    inStock: '',
    minPrice: '',
    maxPrice: '',
    dateStart: '',
    dateEnd: '',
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

  // Update parent when filters change
  useEffect(() => {
    const convertedFilters: Parameters<typeof onFilterChange>[0] = {
      search: searchDebounce || undefined,
      category: localFilters.category || undefined,
      inStock: localFilters.inStock === '' ? undefined : localFilters.inStock === 'true',
      minPrice: localFilters.minPrice ? parseFloat(localFilters.minPrice) : undefined,
      maxPrice: localFilters.maxPrice ? parseFloat(localFilters.maxPrice) : undefined,
      dateRange: (localFilters.dateStart || localFilters.dateEnd) ? {
        start: localFilters.dateStart || undefined,
        end: localFilters.dateEnd || undefined
      } : undefined,
      sortBy: localFilters.sortBy as 'name' | 'price' | 'rating' | 'createdAt',
      sortOrder: localFilters.sortOrder as 'asc' | 'desc'
    };

    onFilterChange(convertedFilters);
  }, [
    searchDebounce,
    localFilters.category,
    localFilters.inStock,
    localFilters.minPrice,
    localFilters.maxPrice,
    localFilters.dateStart,
    localFilters.dateEnd,
    localFilters.sortBy,
    localFilters.sortOrder,
    onFilterChange
  ]);

  // Get statistics for price range
  const priceStats = products.length > 0 ? {
    min: Math.floor(Math.min(...products.map(p => parseFloat(p.price)))),
    max: Math.ceil(Math.max(...products.map(p => parseFloat(p.price))))
  } : { min: 0, max: 1000 };

  // Filter presets
  const filterPresets: FilterPreset[] = [
    {
      id: 'all',
      name: 'All Products',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      filters: {}
    },
    {
      id: 'in-stock',
      name: 'In Stock',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      filters: { inStock: true }
    },
    {
      id: 'out-of-stock',
      name: 'Out of Stock',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      filters: { inStock: false }
    },
    {
      id: 'recent',
      name: 'Recently Added',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      filters: { 
        sortBy: 'createdAt', 
        sortOrder: 'desc',
        dateRange: {
          start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      }
    },
    {
      id: 'low-price',
      name: 'Budget Items',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      filters: { 
        maxPrice: 50,
        sortBy: 'price',
        sortOrder: 'asc'
      }
    }
  ];

  const applyPreset = (preset: FilterPreset) => {
    const newFilters = {
      search: '',
      category: '',
      inStock: preset.filters.inStock === true ? 'true' : preset.filters.inStock === false ? 'false' : '',
      minPrice: preset.filters.minPrice?.toString() || '',
      maxPrice: preset.filters.maxPrice?.toString() || '',
      dateStart: preset.filters.dateRange?.start || '',
      dateEnd: preset.filters.dateRange?.end || '',
      sortBy: preset.filters.sortBy || 'createdAt',
      sortOrder: preset.filters.sortOrder || 'desc'
    };
    setLocalFilters(newFilters);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      search: '',
      category: '',
      inStock: '',
      minPrice: '',
      maxPrice: '',
      dateStart: '',
      dateEnd: '',
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setLocalFilters(defaultFilters);
  };

  // Get unique categories
  const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean))).sort();

  const hasActiveFilters = localFilters.search || localFilters.category || localFilters.inStock || 
    localFilters.minPrice || localFilters.maxPrice || localFilters.dateStart || localFilters.dateEnd ||
    localFilters.sortBy !== 'createdAt' || localFilters.sortOrder !== 'desc';

  const activeFilterCount = [
    localFilters.search,
    localFilters.category,
    localFilters.inStock,
    localFilters.minPrice,
    localFilters.maxPrice,
    localFilters.dateStart || localFilters.dateEnd,
    localFilters.sortBy !== 'createdAt' || localFilters.sortOrder !== 'desc'
  ].filter(Boolean).length;

  return (
    <div className="bg-white shadow rounded-lg">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Search & Filters</h3>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {activeFilterCount} active
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                disabled={loading}
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              {isExpanded ? 'Collapse' : 'Expand'}
              <svg 
                className={`ml-2 h-4 w-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Filter Presets */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-wrap gap-2">
          {filterPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset)}
              disabled={loading}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {preset.icon}
              <span className="ml-1.5">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Basic Filters - Always Visible */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
                placeholder="Search by name, description, or category..."
                value={localFilters.search}
                onChange={(e) => setLocalFilters(prev => ({ ...prev, search: e.target.value }))}
                disabled={loading}
                className="block w-full pl-10 pr-10 py-2 rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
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

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              id="category"
              value={localFilters.category}
              onChange={(e) => setLocalFilters(prev => ({ ...prev, category: e.target.value }))}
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
              onChange={(e) => setLocalFilters(prev => ({ ...prev, inStock: e.target.value }))}
              disabled={loading}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            >
              <option value="">All Products</option>
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Advanced Filters - Collapsible */}
      {isExpanded && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Price Range</label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder={`Min ($${priceStats.min})`}
                      value={localFilters.minPrice}
                      onChange={(e) => setLocalFilters(prev => ({ ...prev, minPrice: e.target.value }))}
                      min={priceStats.min}
                      max={priceStats.max}
                      disabled={loading}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                  <span className="text-gray-500">to</span>
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder={`Max ($${priceStats.max})`}
                      value={localFilters.maxPrice}
                      onChange={(e) => setLocalFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
                      min={priceStats.min}
                      max={priceStats.max}
                      disabled={loading}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  Range: ${priceStats.min} - ${priceStats.max}
                </div>
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Date Added</label>
              <div className="space-y-2">
                <div>
                  <input
                    type="date"
                    value={localFilters.dateStart}
                    onChange={(e) => setLocalFilters(prev => ({ ...prev, dateStart: e.target.value }))}
                    disabled={loading}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                  <label className="text-xs text-gray-500">From</label>
                </div>
                <div>
                  <input
                    type="date"
                    value={localFilters.dateEnd}
                    onChange={(e) => setLocalFilters(prev => ({ ...prev, dateEnd: e.target.value }))}
                    disabled={loading}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                  <label className="text-xs text-gray-500">To</label>
                </div>
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Sort Options</label>
              <div className="space-y-2">
                <select
                  value={`${localFilters.sortBy}-${localFilters.sortOrder}`}
                  onChange={(e) => {
                    const [sortBy, sortOrder] = e.target.value.split('-');
                    setLocalFilters(prev => ({ ...prev, sortBy, sortOrder }));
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
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="px-6 py-3 bg-purple-50 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-purple-800">Active filters:</span>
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
                  onClick={() => setLocalFilters(prev => ({ ...prev, category: '' }))}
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
                  onClick={() => setLocalFilters(prev => ({ ...prev, inStock: '' }))}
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
            {(localFilters.minPrice || localFilters.maxPrice) && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Price: ${localFilters.minPrice || '0'} - ${localFilters.maxPrice || '∞'}
                <button
                  onClick={() => setLocalFilters(prev => ({ ...prev, minPrice: '', maxPrice: '' }))}
                  className="ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full text-yellow-400 hover:text-yellow-600"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {(localFilters.dateStart || localFilters.dateEnd) && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                Date: {localFilters.dateStart || '∞'} to {localFilters.dateEnd || '∞'}
                <button
                  onClick={() => setLocalFilters(prev => ({ ...prev, dateStart: '', dateEnd: '' }))}
                  className="ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full text-indigo-400 hover:text-indigo-600"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
