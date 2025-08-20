import { db } from './index';
import { products, productVariants } from './schema';

export async function seedProducts() {
  console.log('🌱 Seeding products...');

  try {
    // Clear existing products
    await db.delete(productVariants);
    await db.delete(products);

    // Sample products data
    const sampleProducts = [
      {
        id: 'prod_1',
        name: 'Classic White T-Shirt',
        description: 'Premium cotton oversized t-shirt with a comfortable fit',
        price: 29.99,
        originalPrice: 39.99,
        images: ['/assets/1.png'],
        category: 'T-Shirts',
        inStock: true,
        metadata: {
          material: '100% Cotton',
          fit: 'Oversized',
          care: 'Machine wash cold'
        }
      },
      {
        id: 'prod_2',
        name: 'Denim Jacket',
        description: 'Classic denim jacket with modern styling',
        price: 89.99,
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'Jackets',
        inStock: true,
        metadata: {
          material: 'Denim',
          fit: 'Regular',
          care: 'Machine wash cold'
        }
      },
      {
        id: 'prod_3',
        name: 'Black Hoodie',
        description: 'Comfortable black hoodie perfect for casual wear',
        price: 59.99,
        originalPrice: 69.99,
        images: ['/assets/3.png'],
        category: 'Hoodies',
        inStock: true,
        metadata: {
          material: 'Cotton/Polyester blend',
          fit: 'Regular',
          care: 'Machine wash cold'
        }
      },
      {
        id: 'prod_4',
        name: 'Striped Polo Shirt',
        description: 'Classic striped polo shirt for a smart casual look',
        price: 44.99,
        originalPrice: null,
        images: ['/assets/4.png'],
        category: 'Polo Shirts',
        inStock: true,
        metadata: {
          material: 'Cotton',
          fit: 'Regular',
          care: 'Machine wash cold'
        }
      }
    ];

    // Insert products
    for (const product of sampleProducts) {
      await db.insert(products).values(product);
    }

    // Sample product variants
    const sampleVariants = [
      {
        id: 'var_1',
        productId: 'prod_1',
        name: 'Small',
        sku: 'TSHIRT-WHITE-S',
        price: 29.99,
        inStock: true,
        metadata: { size: 'S' }
      },
      {
        id: 'var_2',
        productId: 'prod_1',
        name: 'Medium',
        sku: 'TSHIRT-WHITE-M',
        price: 29.99,
        inStock: true,
        metadata: { size: 'M' }
      },
      {
        id: 'var_3',
        productId: 'prod_1',
        name: 'Large',
        sku: 'TSHIRT-WHITE-L',
        price: 29.99,
        inStock: true,
        metadata: { size: 'L' }
      },
      {
        id: 'var_4',
        productId: 'prod_2',
        name: 'Small',
        sku: 'DENIM-S',
        price: 89.99,
        inStock: true,
        metadata: { size: 'S' }
      },
      {
        id: 'var_5',
        productId: 'prod_2',
        name: 'Medium',
        sku: 'DENIM-M',
        price: 89.99,
        inStock: true,
        metadata: { size: 'M' }
      },
      {
        id: 'var_6',
        productId: 'prod_3',
        name: 'Small',
        sku: 'HOODIE-BLACK-S',
        price: 59.99,
        inStock: true,
        metadata: { size: 'S' }
      },
      {
        id: 'var_7',
        productId: 'prod_3',
        name: 'Medium',
        sku: 'HOODIE-BLACK-M',
        price: 59.99,
        inStock: true,
        metadata: { size: 'M' }
      },
      {
        id: 'var_8',
        productId: 'prod_4',
        name: 'Small',
        sku: 'POLO-STRIPE-S',
        price: 44.99,
        inStock: true,
        metadata: { size: 'S' }
      },
      {
        id: 'var_9',
        productId: 'prod_4',
        name: 'Medium',
        sku: 'POLO-STRIPE-M',
        price: 44.99,
        inStock: true,
        metadata: { size: 'M' }
      }
    ];

    // Insert variants
    for (const variant of sampleVariants) {
      await db.insert(productVariants).values(variant);
    }

    console.log('✅ Products seeded successfully!');
    console.log(`📦 Created ${sampleProducts.length} products with ${sampleVariants.length} variants`);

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
