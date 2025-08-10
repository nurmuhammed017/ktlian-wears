import ProductCard from '../product/ProductCard';

// Mock data - replace with actual data from your API
const featuredProducts = [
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

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of trending styles and must-have pieces
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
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

        <div className="text-center mt-12">
          <a
            href="/products"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
} 