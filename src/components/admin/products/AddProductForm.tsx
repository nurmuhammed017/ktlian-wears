'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/hooks/useProducts';
import ImageUpload from './ImageUpload';

interface AddProductFormProps {
  onSubmit: (productData: ProductFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
  existingProducts?: Product[];
  resetTrigger?: number; // Increment this to trigger form reset
}

export interface ProductFormData {
  name: string;
  description: string;
  price: string;
  category: string;
  slug: string;
  inStock: boolean;
  image: string | null;
}

// Generate slug from name
const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

export default function AddProductForm({ 
  onSubmit, 
  onCancel, 
  loading = false,
  existingProducts = [],
  resetTrigger = 0
}: AddProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: '',
    category: '',
    slug: '',
    inStock: true,
    image: null
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showCustomCategory, setShowCustomCategory] = useState(false);

  // Auto-generate slug when name changes
  useEffect(() => {
    if (formData.name) {
      const newSlug = generateSlug(formData.name);
      setFormData(prev => ({ ...prev, slug: newSlug }));
    }
  }, [formData.name]);

  // Reset form when resetTrigger changes
  useEffect(() => {
    if (resetTrigger > 0) {
      resetForm();
    }
  }, [resetTrigger]);

  // Get unique categories from existing products
  const existingCategories = Array.from(
    new Set(existingProducts.map(p => p.category).filter(Boolean))
  ).sort();

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else {
      // Validate price format
      const priceRegex = /^\d+(\.\d{2})?$/;
      if (!priceRegex.test(formData.price)) {
        newErrors.price = 'Price must be a valid decimal (e.g., 19.99)';
      }
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug is required';
    } else {
      // Check for duplicate slug
      const slugExists = existingProducts.some(p => p.slug === formData.slug);
      if (slugExists) {
        newErrors.slug = 'This slug already exists. Please choose a different one.';
      }
    }

    setErrors(newErrors);
    
    // For form submission, only check required fields (not image)
    const requiredFieldErrors = Object.entries(newErrors).filter(([key]) => key !== 'image');
    
    // Show image warning but don't prevent submission
    if (!formData.image) {
      newErrors.image = 'Product image is recommended for better presentation';
      setErrors(newErrors);
    }
    
    return requiredFieldErrors.length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Focus on first error field
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField && firstErrorField !== 'image') {
        const element = document.getElementById(firstErrorField);
        element?.focus();
      }
      return;
    }

    try {
      await onSubmit(formData);
      // Form will be reset by parent component on success
    } catch (error) {
      console.error('Form submission error:', error);
      // Error is handled by parent component
    }
  };

  // Handle input changes
  const handleChange = (field: keyof ProductFormData, value: string | boolean | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as string]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field as string];
        return newErrors;
      });
    }
  };

  // Handle image change
  const handleImageChange = (imageUrl: string | null) => {
    handleChange('image', imageUrl);
  };

  // Reset form to initial state
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      slug: '',
      inStock: true,
      image: null
    });
    setErrors({});
    setShowCustomCategory(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Product Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Product Name *
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
            errors.name ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter product name"
          disabled={loading}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          placeholder="Enter product description (optional)"
          disabled={loading}
        />
      </div>

      {/* Image Upload */}
      <ImageUpload
        onImageChange={handleImageChange}
        currentImage={formData.image || undefined}
        loading={loading}
      />
      {errors.image && (
        <p className="mt-1 text-sm text-yellow-600">{errors.image}</p>
      )}

      {/* Price */}
      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
          Price *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-500 sm:text-sm">$</span>
          </div>
          <input
            type="text"
            id="price"
            value={formData.price}
            onChange={(e) => handleChange('price', e.target.value)}
            className={`w-full pl-7 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
              errors.price ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="0.00"
            disabled={loading}
          />
        </div>
        {errors.price && (
          <p className="mt-1 text-sm text-red-600">{errors.price}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        
        {!showCustomCategory ? (
          <div className="space-y-2">
            <select
              id="category"
              value={formData.category}
              onChange={(e) => {
                if (e.target.value === '__custom__') {
                  setShowCustomCategory(true);
                  handleChange('category', '');
                } else {
                  handleChange('category', e.target.value);
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              disabled={loading}
            >
              <option value="">Select a category</option>
              {existingCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
              <option value="__custom__">+ Add new category</option>
            </select>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex space-x-2">
              <input
                type="text"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                placeholder="Enter new category name"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                disabled={loading}
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setShowCustomCategory(false);
                  handleChange('category', '');
                }}
                className="px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
            <p className="text-xs text-gray-500">
              Enter a new category name or click Cancel to choose from existing categories.
            </p>
          </div>
        )}
      </div>

      {/* Slug */}
      <div>
        <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-2">
          URL Slug *
        </label>
        <input
          type="text"
          id="slug"
          value={formData.slug}
          onChange={(e) => handleChange('slug', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
            errors.slug ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="product-url-slug"
          disabled={loading}
        />
        {errors.slug && (
          <p className="mt-1 text-sm text-red-600">{errors.slug}</p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          Auto-generated from product name. Must be unique.
        </p>
      </div>

      {/* In Stock Toggle */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="inStock"
          checked={formData.inStock}
          onChange={(e) => handleChange('inStock', e.target.checked)}
          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
          disabled={loading}
        />
        <label htmlFor="inStock" className="ml-2 block text-sm text-gray-700">
          Product is in stock
        </label>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          disabled={loading}
        >
          {loading && (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
          {loading ? 'Creating...' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
