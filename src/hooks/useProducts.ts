import { useState, useEffect, useCallback } from 'react';

// Types for our API responses
interface Product {
  id: string;
  name: string;
  description?: string;
  price: string;
  originalPrice?: string;
  images: string[];
  category?: string;
  slug: string;
  inStock: boolean;
  tags: string[];
  rating?: string;
  reviewCount: number;
  variants: Array<{
    name: string;
    price?: number;
    inStock?: boolean;
    attributes?: Record<string, string>;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface ProductsResponse {
  success: boolean;
  data: {
    products: Product[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
    filters: {
      category?: string | null;
      search?: string | null;
      minPrice?: string | null;
      maxPrice?: string | null;
      inStock?: string | null;
      sortBy: string;
      sortOrder: string;
    };
  };
  error?: string;
  details?: string;
}

interface SingleProductResponse {
  success: boolean;
  data?: Product;
  error?: string;
  details?: string;
}

interface SearchResponse {
  success: boolean;
  data: {
    products: Product[];
    query: string;
    total: number;
    filters: {
      category?: string | null;
      minPrice?: string | null;
      maxPrice?: string | null;
    };
  };
  error?: string;
  details?: string;
}

interface UseProductsFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'name' | 'price' | 'rating' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  pagination: ProductsResponse['data']['pagination'] | null;
  filters: ProductsResponse['data']['filters'] | null;
  refetch: () => void;
  fetchMore: () => void;
  hasMore: boolean;
}

export function useProducts(filters: UseProductsFilters = {}): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<ProductsResponse['data']['pagination'] | null>(null);
  const [apiFilters, setApiFilters] = useState<ProductsResponse['data']['filters'] | null>(null);

  const buildQueryString = useCallback((params: UseProductsFilters) => {
    const searchParams = new URLSearchParams();
    
    if (params.category && params.category !== 'All') searchParams.set('category', params.category);
    if (params.search) searchParams.set('search', params.search);
    if (params.minPrice !== undefined) searchParams.set('minPrice', params.minPrice.toString());
    if (params.maxPrice !== undefined) searchParams.set('maxPrice', params.maxPrice.toString());
    if (params.inStock !== undefined) searchParams.set('inStock', params.inStock.toString());
    if (params.sortBy) searchParams.set('sortBy', params.sortBy);
    if (params.sortOrder) searchParams.set('sortOrder', params.sortOrder);
    if (params.page) searchParams.set('page', params.page.toString());
    if (params.limit) searchParams.set('limit', params.limit.toString());

    return searchParams.toString();
  }, []);

  const fetchProducts = useCallback(async (fetchFilters: UseProductsFilters = {}, append = false) => {
    try {
      if (!append) {
        setLoading(true);
        setError(null);
      }

      const queryString = buildQueryString(fetchFilters);
      const url = `/api/products${queryString ? `?${queryString}` : ''}`;
      
      const response = await fetch(url);
      const data: ProductsResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch products');
      }

      if (append && pagination) {
        // Append to existing products for pagination
        setProducts(prev => [...prev, ...data.data.products]);
      } else {
        // Replace products for new search/filter
        setProducts(data.data.products);
      }
      
      setPagination(data.data.pagination);
      setApiFilters(data.data.filters);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [buildQueryString, pagination]);

  // Initial fetch and refetch when filters change
  useEffect(() => {
    fetchProducts(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.category,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    filters.inStock,
    filters.sortBy,
    filters.sortOrder,
    filters.page,
    filters.limit
  ]);

  const refetch = useCallback(() => {
    fetchProducts(filters);
  }, [fetchProducts, filters]);

  const fetchMore = useCallback(() => {
    if (pagination && pagination.hasNextPage) {
      const nextPageFilters = { ...filters, page: pagination.page + 1 };
      fetchProducts(nextPageFilters, true);
    }
  }, [fetchProducts, filters, pagination]);

  const hasMore = pagination ? pagination.hasNextPage : false;

  return {
    products,
    loading,
    error,
    pagination,
    filters: apiFilters,
    refetch,
    fetchMore,
    hasMore
  };
}

// Hook for fetching a single product
interface UseSingleProductReturn {
  product: Product | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProduct(idOrSlug: string): UseSingleProductReturn {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = useCallback(async () => {
    if (!idOrSlug) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/products/${encodeURIComponent(idOrSlug)}`);
      const data: SingleProductResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      if (!data.success || !data.data) {
        throw new Error(data.error || 'Product not found');
      }

      setProduct(data.data);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  }, [idOrSlug]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const refetch = useCallback(() => {
    fetchProduct();
  }, [fetchProduct]);

  return {
    product,
    loading,
    error,
    refetch
  };
}

// Hook for searching products
interface UseProductSearchReturn {
  results: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  query: string;
  search: (query: string, filters?: { category?: string; minPrice?: number; maxPrice?: number }) => void;
  clearSearch: () => void;
}

export function useProductSearch(): UseProductSearchReturn {
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState('');

  const search = useCallback(async (
    searchQuery: string, 
    filters: { category?: string; minPrice?: number; maxPrice?: number } = {}
  ) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setTotal(0);
      setQuery('');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setQuery(searchQuery);

      const searchParams = new URLSearchParams({ q: searchQuery });
      if (filters.category && filters.category !== 'All') searchParams.set('category', filters.category);
      if (filters.minPrice !== undefined) searchParams.set('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== undefined) searchParams.set('maxPrice', filters.maxPrice.toString());

      const response = await fetch(`/api/products/search?${searchParams.toString()}`);
      const data: SearchResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      if (!data.success) {
        throw new Error(data.error || 'Search failed');
      }

      setResults(data.data.products);
      setTotal(data.data.total);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Search failed';
      setError(errorMessage);
      console.error('Error searching products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setResults([]);
    setTotal(0);
    setQuery('');
    setError(null);
  }, []);

  return {
    results,
    loading,
    error,
    total,
    query,
    search,
    clearSearch
  };
}

// Export the Product type for use in components
export type { Product };
