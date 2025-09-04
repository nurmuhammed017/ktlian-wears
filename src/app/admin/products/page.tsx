'use client';

import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useToast } from '@/contexts/ToastContext';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { 
  ProductsTable, 
  ProductsStats, 
  ProductModal,
  QuickEditForm,
  DeleteConfirmModal,
  AddProductModal
} from '@/components/admin/products';
import type { ProductFormData } from '@/components/admin/products/AddProductForm';
import type { Product } from '@/hooks/useProducts';

export default function AdminProductsPage() {
  const { showSuccess, showError } = useToast();
  
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    sortBy: 'createdAt' as const,
    sortOrder: 'desc' as const
  });

  // Modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalState, setModalState] = useState({
    view: false,
    edit: false,
    delete: false,
    add: false
  });
  const [productsToDelete, setProductsToDelete] = useState<Product[]>([]);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [formResetTrigger, setFormResetTrigger] = useState(0);

  const { products, loading, error, pagination, refetch } = useProducts(filters);


  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  // Modal control functions
  const closeModals = () => {
    setModalState({ view: false, edit: false, delete: false, add: false });
    setSelectedProduct(null);
    setProductsToDelete([]);
    setIsCreatingProduct(false);
  };

  // Handle product actions
  const handleProductAction = (productId: string, action: 'view' | 'edit' | 'delete') => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setSelectedProduct(product);
    
    switch (action) {
      case 'view':
        setModalState({ view: true, edit: false, delete: false, add: false });
        break;
      case 'edit':
        setModalState({ view: false, edit: true, delete: false, add: false });
        break;
      case 'delete':
        setProductsToDelete([product]);
        setModalState({ view: false, edit: false, delete: true, add: false });
        break;
    }
  };

  // Handle bulk actions
  const handleBulkAction = async (productIds: string[], action: 'delete' | 'stock-toggle') => {
    const selectedProducts = products.filter(p => productIds.includes(p.id));
    
    if (action === 'delete') {
      setProductsToDelete(selectedProducts);
      setModalState({ view: false, edit: false, delete: true, add: false });
    } else if (action === 'stock-toggle') {
      // Toggle stock status for all selected products
      for (const product of selectedProducts) {
        await handleToggleStock(product);
      }
    }
  };

  // Handle product update
  const handleProductUpdate = async (productId: string, updates: Partial<Product>) => {
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || `Failed to update product (${response.status})`);
      }

      // Success notification
      showSuccess('Product Updated', 'Product has been updated successfully.');

      // Refresh products list
      await refetch();
    } catch (error) {
      console.error('Failed to update product:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      showError('Update Failed', errorMessage);
      
      throw error;
    }
  };

  // Handle product deletion
  const handleProductDelete = async (productIds: string[]) => {
    try {
      let deletedCount = 0;
      
      // Delete products sequentially
      for (const id of productIds) {
        const response = await fetch(`/api/products/${id}`, {
          method: 'DELETE',
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || `Failed to delete product (${response.status})`);
        }
        
        deletedCount++;
      }

      // Success notification
      const message = deletedCount === 1 
        ? 'Product has been deleted successfully.' 
        : `${deletedCount} products have been deleted successfully.`;
      showSuccess('Products Deleted', message);

      // Refresh products list
      await refetch();
    } catch (error) {
      console.error('Failed to delete products:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      showError('Delete Failed', errorMessage);
      
      throw error;
    }
  };

  // Handle stock toggle
  const handleToggleStock = async (product: Product) => {
    await handleProductUpdate(product.id, { inStock: !product.inStock });
  };

  // Handle product creation
  const handleProductCreate = async (productData: ProductFormData) => {
    setIsCreatingProduct(true);
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...productData,
          images: productData.image ? [productData.image] : [], // Use uploaded image
          tags: [], // Basic implementation
          variants: [] // Basic implementation
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        // Handle specific error cases
        if (response.status === 409) {
          throw new Error('A product with this slug already exists. Please choose a different name.');
        } else if (response.status === 400) {
          const validationErrors = data.details?.map((err: any) => err.message).join(', ') || 'Invalid product data';
          throw new Error(`Validation failed: ${validationErrors}`);
        } else {
          throw new Error(data.error || `Server error (${response.status}): Failed to create product`);
        }
      }

      // Success - show notification and refresh
      showSuccess(
        'Product Created Successfully!',
        `"${productData.name}" has been added to your inventory.`
      );

      // Refresh products list and close modal
      await refetch();
      closeModals();
      
      // Reset form for next use
      setFormResetTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Failed to create product:', error);
      
      // Show user-friendly error message
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      showError(
        'Failed to Create Product',
        errorMessage
      );
      
      // Re-throw to prevent modal from closing
      throw error;
    } finally {
      setIsCreatingProduct(false);
    }
  };


  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage your store's product inventory
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={refetch}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
            <button 
              onClick={() => setModalState({ view: false, edit: false, delete: false, add: true })}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Product
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <ProductsStats 
        products={products} 
        totalCount={pagination?.total} 
        loading={loading} 
      />


      {/* Error State */}
      {error && (
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <div className="text-red-500 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Products</h3>
          <p className="text-gray-500 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Products Table */}
      {!error && (
        <ProductsTable
          products={products}
          loading={loading}
          onProductAction={handleProductAction}
          onBulkAction={handleBulkAction}
        />
      )}

      {/* Pagination */}
      {!loading && !error && pagination && pagination.totalPages > 1 && (
        <div className="bg-white shadow rounded-lg px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to{' '}
              {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
              {pagination.total} results
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={!pagination.hasPreviousPage}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-gray-700 px-3 py-2">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={!pagination.hasNextPage}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product View Modal */}
      <ProductModal
        isOpen={modalState.view}
        onClose={closeModals}
        product={selectedProduct}
        onEdit={(product) => {
          setSelectedProduct(product);
          setModalState({ view: false, edit: true, delete: false, add: false });
        }}
        onDelete={(product) => {
          setProductsToDelete([product]);
          setModalState({ view: false, edit: false, delete: true, add: false });
        }}
        onToggleStock={handleToggleStock}
      />

      {/* Quick Edit Modal */}
      <QuickEditForm
        isOpen={modalState.edit}
        onClose={closeModals}
        product={selectedProduct}
        onSave={handleProductUpdate}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={modalState.delete}
        onClose={closeModals}
        products={productsToDelete}
        onConfirm={handleProductDelete}
      />

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={modalState.add}
        onClose={closeModals}
        onSubmit={handleProductCreate}
        loading={isCreatingProduct}
        existingProducts={products}
        resetTrigger={formResetTrigger}
      />
    </div>
  );
}
