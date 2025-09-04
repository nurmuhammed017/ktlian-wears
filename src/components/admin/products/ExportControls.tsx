'use client';

import { useState } from 'react';
import type { Product } from '@/hooks/useProducts';

interface ExportControlsProps {
  products: Product[];
  filteredCount: number;
  onExport?: (format: 'csv' | 'json' | 'xlsx', products: Product[]) => void;
}

export default function ExportControls({ products, filteredCount, onExport }: ExportControlsProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleExport = async (format: 'csv' | 'json' | 'xlsx') => {
    if (!products.length) return;

    setIsExporting(true);
    try {
      if (onExport) {
        await onExport(format, products);
      } else {
        // Default export implementation
        await exportProducts(products, format);
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
      setShowExportMenu(false);
    }
  };

  const exportProducts = async (productsToExport: Product[], format: 'csv' | 'json' | 'xlsx') => {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `products-export-${timestamp}`;

    switch (format) {
      case 'csv':
        await exportToCSV(productsToExport, filename);
        break;
      case 'json':
        await exportToJSON(productsToExport, filename);
        break;
      case 'xlsx':
        // For now, fallback to CSV
        await exportToCSV(productsToExport, filename);
        break;
    }
  };

  const exportToCSV = async (productsToExport: Product[], filename: string) => {
    const headers = [
      'ID',
      'Name',
      'Description',
      'Price',
      'Original Price',
      'Category',
      'Slug',
      'In Stock',
      'Tags',
      'Rating',
      'Review Count',
      'Images',
      'Created At',
      'Updated At'
    ];

    const csvContent = [
      headers.join(','),
      ...productsToExport.map(product => [
        product.id,
        `"${product.name.replace(/"/g, '""')}"`,
        `"${(product.description || '').replace(/"/g, '""')}"`,
        product.price,
        product.originalPrice || '',
        `"${(product.category || '').replace(/"/g, '""')}"`,
        product.slug,
        product.inStock ? 'Yes' : 'No',
        `"${product.tags.join(', ')}"`,
        product.rating || '',
        product.reviewCount,
        product.images.length,
        product.createdAt,
        product.updatedAt
      ].join(','))
    ].join('\n');

    downloadFile(csvContent, `${filename}.csv`, 'text/csv');
  };

  const exportToJSON = async (productsToExport: Product[], filename: string) => {
    const jsonContent = JSON.stringify({
      exportDate: new Date().toISOString(),
      totalProducts: productsToExport.length,
      products: productsToExport
    }, null, 2);

    downloadFile(jsonContent, `${filename}.json`, 'application/json');
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!products.length) {
    return null;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowExportMenu(!showExportMenu)}
        disabled={isExporting}
        className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isExporting ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Exporting...
          </>
        ) : (
          <>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export ({filteredCount})
          </>
        )}
        <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showExportMenu && (
        <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="py-1">
            <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
              Export {filteredCount} products
            </div>
            
            <button
              onClick={() => handleExport('csv')}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <svg className="w-4 h-4 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div className="text-left">
                <div className="font-medium">CSV File</div>
                <div className="text-xs text-gray-500">Spreadsheet format</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('json')}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <svg className="w-4 h-4 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <div className="text-left">
                <div className="font-medium">JSON File</div>
                <div className="text-xs text-gray-500">Developer format</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('xlsx')}
              disabled
              className="flex items-center w-full px-4 py-2 text-sm text-gray-400 cursor-not-allowed"
            >
              <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div className="text-left">
                <div className="font-medium">Excel File</div>
                <div className="text-xs text-gray-400">Coming soon</div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {showExportMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </div>
  );
}
