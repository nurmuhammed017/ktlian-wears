'use client';

import { useState, useEffect } from 'react';
import { Product, ProductFormData } from '@/types';

const PRODUCTS_STORAGE_KEY = 'ktlian-products';

// Generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export function useProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load products from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);
        setProducts(parsedProducts);
      } catch (error) {
        console.error('Error loading products from localStorage:', error);
      }
    } else {
      // Initialize with default products if none exist
      const defaultProducts: Product[] = [
        {
          id: '1',
          name: 'Classic White T-Shirt',
          description: 'A comfortable and stylish white t-shirt made from premium cotton.',
          price: '29.99',
          originalPrice: '39.99',
          images: ['/assets/1.png'],
          category: 'T-Shirts',
          slug: 'classic-white-tshirt',
          inStock: true,
          tags: ['casual', 'cotton', 'white'],
          rating: '4.5',
          reviewCount: 128,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '2',
          name: 'Denim Jacket',
          description: 'Classic denim jacket perfect for any casual occasion.',
          price: '89.99',
          originalPrice: null,
          images: ['/assets/2.png'],
          category: 'Jackets',
          slug: 'denim-jacket',
          inStock: true,
          tags: ['denim', 'jacket', 'casual'],
          rating: '4.3',
          reviewCount: 89,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '3',
          name: 'Slim Fit Jeans',
          description: 'Modern slim fit jeans with stretch comfort.',
          price: '59.99',
          originalPrice: '79.99',
          images: ['/assets/3.png'],
          category: 'Jeans',
          slug: 'slim-fit-jeans',
          inStock: true,
          tags: ['jeans', 'slim-fit', 'stretch'],
          rating: '4.7',
          reviewCount: 156,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '4',
          name: 'Casual Sneakers',
          description: 'Comfortable and stylish sneakers for everyday wear.',
          price: '79.99',
          originalPrice: null,
          images: ['/assets/4.png'],
          category: 'Footwear',
          slug: 'casual-sneakers',
          inStock: true,
          tags: ['sneakers', 'casual', 'comfortable'],
          rating: '4.4',
          reviewCount: 203,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '5',
          name: 'Hooded Sweatshirt',
          description: 'Warm and cozy hooded sweatshirt for cold weather.',
          price: '49.99',
          originalPrice: '69.99',
          images: ['/assets/6a89ba43d11244a1b2c4fb9050f982e8_08bfa76f-61be-4a62-86c1-d3cfe6aa6001.png'],
          category: 'Hoodies',
          slug: 'hooded-sweatshirt',
          inStock: true,
          tags: ['hoodie', 'warm', 'casual'],
          rating: '4.6',
          reviewCount: 167,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '6',
          name: 'Summer Dress',
          description: 'Light and breezy summer dress perfect for warm days.',
          price: '69.99',
          originalPrice: null,
          images: ['/assets/8c75d81776d1481c996e30daab6cf16c_88180d04-3e49-4900-8b5c-a34070da2985.png'],
          category: 'Dresses',
          slug: 'summer-dress',
          inStock: true,
          tags: ['dress', 'summer', 'light'],
          rating: '4.2',
          reviewCount: 94,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '7',
          name: 'Leather Bag',
          description: 'Premium leather bag with multiple compartments.',
          price: '129.99',
          originalPrice: '159.99',
          images: ['/assets/570bb2605dfa4909b31db43014c0ff26_745fe701-a566-4a9b-8462-442cecbab305.png'],
          category: 'Accessories',
          slug: 'leather-bag',
          inStock: true,
          tags: ['leather', 'bag', 'premium'],
          rating: '4.8',
          reviewCount: 78,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '8',
          name: 'Polo Shirt',
          description: 'Classic polo shirt suitable for both casual and semi-formal occasions.',
          price: '34.99',
          originalPrice: null,
          images: ['/assets/2b612f28015c461c9293bcfa01901a82_7e5706c9-7a36-4ad0-bf9e-e093465815bb.png'],
          category: 'Shirts',
          slug: 'polo-shirt',
          inStock: true,
          tags: ['polo', 'shirt', 'classic'],
          rating: '4.1',
          reviewCount: 112,
          variants: [],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
      ];
      setProducts(defaultProducts);
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(defaultProducts));
    }
    setIsLoading(false);
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    }
  }, [products, isLoading]);

  const addProduct = async (productData: ProductFormData): Promise<{ success: boolean; error?: string }> => {
    try {
      const newProduct: Product = {
        id: generateId(),
        ...productData,
        price: productData.price.toString(),
        originalPrice: productData.originalPrice?.toString() || null,
        rating: productData.rating?.toString() || null,
        reviewCount: productData.reviewCount || 0,
        variants: productData.variants || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setProducts(prev => [...prev, newProduct]);
      return { success: true };
    } catch (error) {
      console.error('Error adding product:', error);
      return { success: false, error: 'Failed to add product' };
    }
  };

  const updateProduct = async (id: string, productData: Partial<ProductFormData>): Promise<{ success: boolean; error?: string }> => {
    try {
      setProducts(prev => prev.map(product => 
        product.id === id 
          ? { 
              ...product, 
              ...productData, 
              price: productData.price ? productData.price.toString() : product.price,
              originalPrice: productData.originalPrice !== undefined 
                ? (productData.originalPrice?.toString() || null) 
                : product.originalPrice,
              rating: productData.rating !== undefined 
                ? (productData.rating?.toString() || null) 
                : product.rating,
              reviewCount: productData.reviewCount !== undefined 
                ? (productData.reviewCount || 0) 
                : product.reviewCount,
              variants: productData.variants !== undefined 
                ? (productData.variants || []) 
                : product.variants,
              updatedAt: new Date() 
            }
          : product
      ));
      return { success: true };
    } catch (error) {
      console.error('Error updating product:', error);
      return { success: false, error: 'Failed to update product' };
    }
  };

  const deleteProduct = async (id: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setProducts(prev => prev.filter(product => product.id !== id));
      return { success: true };
    } catch (error) {
      console.error('Error deleting product:', error);
      return { success: false, error: 'Failed to delete product' };
    }
  };

  const getProduct = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
  };

  const getProductsByCategory = (category: string): Product[] => {
    return products.filter(product => product.category === category);
  };

  const searchProducts = (query: string): Product[] => {
    const lowercaseQuery = query.toLowerCase();
    return products.filter(product => 
      product.name.toLowerCase().includes(lowercaseQuery) ||
      (product.description && product.description.toLowerCase().includes(lowercaseQuery)) ||
      (product.tags && product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)))
    );
  };

  return {
    products,
    isLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    getProductsByCategory,
    searchProducts,
  };
}
