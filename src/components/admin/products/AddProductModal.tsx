'use client';

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import AddProductForm, { type ProductFormData } from './AddProductForm';
import type { Product } from '@/hooks/useProducts';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (productData: ProductFormData) => Promise<void>;
  loading?: boolean;
  existingProducts?: Product[];
  resetTrigger?: number;
}

export default function AddProductModal({
  isOpen,
  onClose,
  onSubmit,
  loading = false,
  existingProducts = [],
  resetTrigger = 0
}: AddProductModalProps) {
  
  const handleSubmit = async (productData: ProductFormData) => {
    try {
      await onSubmit(productData);
      // Modal will be closed by parent component on success
    } catch (error) {
      // Error handling will be done by parent component
      throw error;
    }
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={loading ? () => {} : onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                {/* Modal Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                      Add New Product
                    </Dialog.Title>
                    {!loading && (
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                      >
                        <span className="sr-only">Close</span>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    Fill in the basic information to create a new product.
                  </p>
                </div>

                {/* Form Content */}
                <div className="max-h-[60vh] overflow-y-auto">
                  <AddProductForm
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                    loading={loading}
                    existingProducts={existingProducts}
                    resetTrigger={resetTrigger}
                  />
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
