import Link from 'next/link';
import Image from 'next/image';

// Mock collections data - replace with actual API call
const collections = [
  {
    id: '1',
    name: 'Summer Collection',
    description: 'Light and breezy styles for the warm season',
    image: '/assets/Untitled_design-12.jpg',
    slug: 'summer-collection',
    productCount: 24
  },
  {
    id: '2',
    name: 'Winter Essentials',
    description: 'Cozy and warm clothing for cold weather',
    image: '/assets/Untitled_design-13.jpg',
    slug: 'winter-essentials',
    productCount: 18
  },
  {
    id: '3',
    name: 'Casual Wear',
    description: 'Comfortable everyday clothing',
    image: '/assets/1.png',
    slug: 'casual-wear',
    productCount: 32
  },
  {
    id: '4',
    name: 'Formal Attire',
    description: 'Elegant and professional clothing',
    image: '/assets/2.png',
    slug: 'formal-attire',
    productCount: 15
  },
  {
    id: '5',
    name: 'Accessories',
    description: 'Complete your look with our accessories',
    image: '/assets/570bb2605dfa4909b31db43014c0ff26_745fe701-a566-4a9b-8462-442cecbab305.png',
    slug: 'accessories',
    productCount: 28
  },
  {
    id: '6',
    name: 'Footwear',
    description: 'Stylish shoes for every occasion',
    image: '/assets/4.png',
    slug: 'footwear',
    productCount: 22
  }
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Collections</h1>
          <p className="mt-2 text-gray-600">Explore our curated collections of stylish clothing and accessories</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group block bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-semibold text-white mb-1">{collection.name}</h3>
                  <p className="text-sm text-white opacity-90">{collection.productCount} products</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {collection.description}
                </p>
                <div className="mt-4 flex items-center text-purple-600 font-medium text-sm group-hover:text-purple-700 transition-colors">
                  Shop Collection
                  <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Collection Banner */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="p-8 lg:p-12">
              <h2 className="text-3xl font-bold text-white mb-4">New Arrivals</h2>
              <p className="text-purple-100 text-lg mb-6">
                Discover the latest trends and styles in our newest collection. 
                Be the first to shop our fresh arrivals.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-purple-600 bg-white hover:bg-gray-50 transition-colors"
              >
                Shop New Arrivals
              </Link>
            </div>
            <div className="relative h-64 lg:h-auto">
              <Image
                src="/assets/Untitleddesign-2.jpg"
                alt="New Arrivals"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Categories Quick Links */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'T-Shirts', slug: 't-shirts', count: 45 },
              { name: 'Jeans', slug: 'jeans', count: 32 },
              { name: 'Dresses', slug: 'dresses', count: 28 },
              { name: 'Jackets', slug: 'jackets', count: 19 },
              { name: 'Shoes', slug: 'shoes', count: 25 },
              { name: 'Bags', slug: 'bags', count: 15 }
            ].map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow"
              >
                <h3 className="font-medium text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 