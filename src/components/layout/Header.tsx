'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import CartIcon from '@/components/cart/CartIcon';

// Product data for search functionality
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
  }
];

export default function Header() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState<Array<Record<string, unknown>>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
        setSearchValue("");
        setSearchResults([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchValue(query);
    
    if (query.trim().length === 0) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay for better UX
    setTimeout(() => {
      const results = allProducts.filter(product => {
        const searchTerm = query.toLowerCase();
        const productName = product.name.toLowerCase();
        const productCategory = product.category.toLowerCase();
        
        // Check if search term matches product name or category
        return productName.includes(searchTerm) || productCategory.includes(searchTerm);
      });
      
      setSearchResults(results);
      setIsSearching(false);
    }, 300);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      // Redirect to products page with search query
      window.location.href = `/products?search=${encodeURIComponent(searchValue)}`;
    }
  };

  const handleProductClick = (slug: string) => {
    setShowSearch(false);
    setSearchValue("");
    setSearchResults([]);
    window.location.href = `/products/${slug}`;
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-gray-900">Ktlian Wears</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Products
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Contact
            </Link>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative" ref={searchRef}>
              <button
                className="p-2 text-gray-700 hover:text-gray-900 focus:outline-none"
                onClick={() => setShowSearch((v) => !v)}
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {showSearch && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                  {/* Search Input */}
                  <form onSubmit={handleSearchSubmit} className="p-3 border-b border-gray-100">
                    <div className="flex">
                      <input
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md outline-none text-gray-900 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Search products..."
                        value={searchValue}
                        onChange={(e) => handleSearch(e.target.value)}
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-purple-600 text-white rounded-r-md hover:bg-purple-700 transition-colors"
                      >
                        Search
                      </button>
                    </div>
                  </form>

                  {/* Search Results */}
                  <div className="max-h-96 overflow-y-auto">
                    {searchValue.trim() && (
                      <div className="px-3 py-2 text-sm text-gray-500 border-b border-gray-100">
                        {isSearching ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                            <span>Searching...</span>
                          </div>
                        ) : (
                          <span>
                            {searchResults.length > 0 
                              ? `Found ${searchResults.length} result${searchResults.length === 1 ? '' : 's'} for &quot;${searchValue}&quot;`
                                                              : `No results found for &quot;${searchValue}&quot;`
                            }
                          </span>
                        )}
                      </div>
                    )}

                    {/* Results List */}
                    {searchResults.length > 0 && (
                      <div className="p-2">
                        {searchResults.map((product, index) => (
                          <div
                            key={product.id as string || index}
                            onClick={() => handleProductClick(product.slug as string)}
                            className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md cursor-pointer transition-colors"
                          >
                            <div className="relative w-12 h-12 flex-shrink-0">
                              <Image
                                src={product.image as string}
                                alt={product.name as string}
                                fill
                                className="object-cover rounded-md"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{product.name as string}</p>
                              <p className="text-xs text-gray-500">{product.category as string}</p>
                              <p className="text-sm font-semibold text-purple-600">
                                ${product.price as number}
                                {(product.originalPrice as number) > 0 && (
                                  <span className="text-xs text-gray-400 line-through ml-2">${product.originalPrice as number}</span>
                                )}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* View All Results */}
                    {searchResults.length > 0 && (
                      <div className="p-3 border-t border-gray-100">
                        <button
                          onClick={handleSearchSubmit}
                          className="w-full text-center text-sm text-purple-600 hover:text-purple-700 font-medium py-2 hover:bg-purple-50 rounded-md transition-colors"
                        >
                          View all results for &quot;{searchValue}&quot;
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Account */}
            {user ? (
              <div className="relative group">
                <button className="p-2 text-gray-700 hover:text-gray-900 flex items-center space-x-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">
                    {user.firstName || user.email.split('@')[0]}
                  </span>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/login" className="p-2 text-gray-700 hover:text-gray-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            )}

            {/* Cart Icon */}
            <CartIcon />

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                Home
              </Link>
              <Link href="/products" className="block px-3 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                Products
              </Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                About
              </Link>
              <Link href="/contact" className="block px-3 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
} 