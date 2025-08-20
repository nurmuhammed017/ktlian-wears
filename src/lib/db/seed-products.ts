import { db } from './index';
import { products } from './schema';

export async function seedProducts() {
  console.log('🌱 Seeding products...');

  try {
    // Clear existing products
    await db.delete(products);

    // Sample products data with variants included as JSON
    const sampleProducts = [
      {
        id: 'prod_1',
        name: 'Classic White T-Shirt',
        description: 'Premium cotton oversized t-shirt with a comfortable fit',
        price: '29.99',
        originalPrice: '39.99',
        images: ['/assets/1.png'],
        category: 'T-Shirts',
        slug: 'classic-white-t-shirt',
        inStock: true,
        tags: ['cotton', 'oversized', 'casual'],
        rating: '4.5',
        reviewCount: 12,
        variants: [
          {
            name: 'Small',
            price: 29.99,
            inStock: true,
            attributes: { size: 'S' }
          },
          {
            name: 'Medium',
            price: 29.99,
            inStock: true,
            attributes: { size: 'M' }
          },
          {
            name: 'Large',
            price: 29.99,
            inStock: true,
            attributes: { size: 'L' }
          }
        ]
      },
      {
        id: 'prod_2',
        name: 'Denim Jacket',
        description: 'Classic denim jacket with modern styling',
        price: '89.99',
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'Jackets',
        slug: 'denim-jacket',
        inStock: true,
        tags: ['denim', 'jacket', 'casual'],
        rating: '4.3',
        reviewCount: 8,
        variants: [
          {
            name: 'Small',
            price: 89.99,
            inStock: true,
            attributes: { size: 'S' }
          },
          {
            name: 'Medium',
            price: 89.99,
            inStock: true,
            attributes: { size: 'M' }
          }
        ]
      },
      {
        id: 'prod_3',
        name: 'Black Hoodie',
        description: 'Comfortable black hoodie perfect for casual wear',
        price: '59.99',
        originalPrice: '69.99',
        images: ['/assets/3.png'],
        category: 'Hoodies',
        slug: 'black-hoodie',
        inStock: true,
        tags: ['hoodie', 'casual', 'warm'],
        rating: '4.7',
        reviewCount: 15,
        variants: [
          {
            name: 'Small',
            price: 59.99,
            inStock: true,
            attributes: { size: 'S' }
          },
          {
            name: 'Medium',
            price: 59.99,
            inStock: true,
            attributes: { size: 'M' }
          }
        ]
      },
      {
        id: 'prod_4',
        name: 'Striped Polo Shirt',
        description: 'Classic striped polo shirt for a smart casual look',
        price: '44.99',
        originalPrice: null,
        images: ['/assets/4.png'],
        category: 'Polo Shirts',
        slug: 'striped-polo-shirt',
        inStock: true,
        tags: ['polo', 'striped', 'smart-casual'],
        rating: '4.2',
        reviewCount: 6,
        variants: [
          {
            name: 'Small',
            price: 44.99,
            inStock: true,
            attributes: { size: 'S' }
          },
          {
            name: 'Medium',
            price: 44.99,
            inStock: true,
            attributes: { size: 'M' }
          }
        ]
      }
    ];

    // Insert products
    for (const product of sampleProducts) {
      await db.insert(products).values(product);
    }

    console.log('✅ Products seeded successfully!');
    console.log(`📦 Created ${sampleProducts.length} products with variants`);

  } catch (error) {
    console.error('❌ Error seeding products:', error);
    throw error;
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedProducts()
    .then(() => {
      console.log('🎉 Product seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Product seeding failed:', error);
      process.exit(1);
    });
}
