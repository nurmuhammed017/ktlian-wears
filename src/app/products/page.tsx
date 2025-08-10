import ProductCard from '@/components/product/ProductCard';

// Mock data - replace with actual API call
const allProducts = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: '/assets/1.png',
    category: 'T-Shirts',
    slug: 'classic-white-tshirt'
  },
  {
    id: '2',
    name: 'Denim Jacket',
    price: 89.99,
    image: '/assets/2.png',
    category: 'Jackets',
    slug: 'denim-jacket'
  },
  {
    id: '3',
    name: 'Slim Fit Jeans',
    price: 59.99,
    originalPrice: 79.99,
    image: '/assets/3.png',
    category: 'Jeans',
    slug: 'slim-fit-jeans'
  },
  {
    id: '4',
    name: 'Casual Sneakers',
    price: 79.99,
    image: '/assets/4.png',
    category: 'Footwear',
    slug: 'casual-sneakers'
  },
  {
    id: '5',
    name: 'Hooded Sweatshirt',
    price: 49.99,
    originalPrice: 69.99,
    image: '/assets/6a89ba43d11244a1b2c4fb9050f982e8_08bfa76f-61be-4a62-86c1-d3cfe6aa6001.png',
    category: 'Hoodies',
    slug: 'hooded-sweatshirt'
  },
  {
    id: '6',
    name: 'Summer Dress',
    price: 69.99,
    image: '/assets/8c75d81776d1481c996e30daab6cf16c_88180d04-3e49-4900-8b5c-a34070da2985.png',
    category: 'Dresses',
    slug: 'summer-dress'
  },
  {
    id: '7',
    name: 'Leather Bag',
    price: 129.99,
    originalPrice: 159.99,
    image: '/assets/570bb2605dfa4909b31db43014c0ff26_745fe701-a566-4a9b-8462-442cecbab305.png',
    category: 'Accessories',
    slug: 'leather-bag'
  },
  {
    id: '8',
    name: 'Polo Shirt',
    price: 34.99,
    image: '/assets/2b612f28015c461c9293bcfa01901a82_7e5706c9-7a36-4ad0-bf9e-e093465815bb.png',
    category: 'Shirts',
    slug: 'polo-shirt'
  }
];

const categories = ['All', 'T-Shirts', 'Jackets', 'Jeans', 'Footwear', 'Hoodies', 'Dresses', 'Accessories', 'Shirts'];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
          <p className="mt-2 text-gray-600">Discover our complete collection of stylish clothing and accessories</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              
              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Under $25</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">$25 - $50</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">$50 - $100</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Over $100</span>
                  </label>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Sort By</h4>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Best Selling</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  image={product.image}
                  category={product.category}
                  slug={product.slug}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  Previous
                </button>
                <button className="px-3 py-2 text-sm font-medium text-white bg-purple-600 border border-purple-600 rounded-md">
                  1
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  2
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  3
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 