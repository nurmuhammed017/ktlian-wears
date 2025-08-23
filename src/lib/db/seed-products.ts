import { db } from './index';
import { products } from './schema';

export async function seedProducts() {
  console.log('🌱 Seeding products...');

  try {
    // Clear existing products
    await db.delete(products);

    // KTLIAN WEARS products data
    const ktlianProducts = [
      {
        name: 'Abi Said Yes Oversized T-Shirt',
        description: 'Premium oversized t-shirt with "abi yes" design in blue text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/1.png'],
        category: 'T-Shirts',
        slug: 'abi-said-yes-oversized-tshirt',
        inStock: false, // isSoldOut: true
        tags: ['oversized', 'cotton', 'ktlian', 'sticker-bonus'],
        rating: '4.8',
        reviewCount: 25,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Abla Said Yes Oversized T-Shirt',
        description: 'Premium oversized t-shirt with "abla said" design in red text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'T-Shirts',
        slug: 'abla-said-yes-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'sticker-bonus'],
        rating: '4.7',
        reviewCount: 22,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'BIL Oversized T-Shirt',
        description: 'Premium oversized t-shirt with ".bil." design in black text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/3.png'],
        category: 'T-Shirts',
        slug: 'bil-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'bil', 'sticker-bonus'],
        rating: '4.6',
        reviewCount: 18,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'bilest.92 Oversized T-Shirt',
        description: 'Black t-shirt with "BILIM INNOVATION EST. 1992" logo design. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/4.png'],
        category: 'T-Shirts',
        slug: 'bilest-92-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'bilim', 'black', 'sticker-bonus'],
        rating: '4.9',
        reviewCount: 31,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Bilim Oversized T-Shirt',
        description: 'White t-shirt with "BILIM" design in blue text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/1.png'],
        category: 'T-Shirts',
        slug: 'bilim-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'bilim', 'white', 'sticker-bonus'],
        rating: '4.5',
        reviewCount: 14,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Born Ktlian Oversized T-Shirt',
        description: 'White t-shirt with "KTLIAN" design in black text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'T-Shirts',
        slug: 'born-ktlian-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'white', 'sticker-bonus'],
        rating: '4.8',
        reviewCount: 27,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Green BILIM T-shirt',
        description: 'Dark green t-shirt with "BILIM" design in yellow text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/3.png'],
        category: 'T-Shirts',
        slug: 'green-bilim-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'bilim', 'green', 'sticker-bonus'],
        rating: '4.7',
        reviewCount: 19,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Key To Life Oversized T-Shirt',
        description: 'White t-shirt with "KEY TO LIFE" design in black text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/4.png'],
        category: 'T-Shirts',
        slug: 'key-to-life-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'motivational', 'sticker-bonus'],
        rating: '4.6',
        reviewCount: 16,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Lyceum Oversized T-Shirt',
        description: 'White t-shirt with "Lyceum" design in purple text. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/1.png'],
        category: 'T-Shirts',
        slug: 'lyceum-oversized-tshirt',
        inStock: false,
        tags: ['oversized', 'cotton', 'ktlian', 'lyceum', 'educational', 'sticker-bonus'],
        rating: '4.4',
        reviewCount: 12,
        variants: [
          { name: 'Small', price: 24.99, inStock: false, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: false, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: false, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: false, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Premium Sticker Pack',
        description: 'Premium sticker collection featuring "HAYIRLISI", "BIL", "LYCEUM", "KTL", "BILIM" designs',
        price: '2.70',
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'Stickers',
        slug: 'premium-sticker-pack',
        inStock: false,
        tags: ['stickers', 'premium', 'ktlian', 'collection'],
        rating: '4.9',
        reviewCount: 48,
        variants: [
          { name: 'Standard Pack', price: 2.70, inStock: false, attributes: { quantity: '5-pieces' } }
        ]
      },
      {
        name: 'Premium Sticker Pack2',
        description: 'Premium sticker collection with globe, "proud to be ktlian", "KTL Vibes", and barcode designs',
        price: '2.00',
        originalPrice: null,
        images: ['/assets/3.png'],
        category: 'Stickers',
        slug: 'premium-sticker-pack2',
        inStock: false,
        tags: ['stickers', 'premium', 'ktlian', 'vibes', 'pride'],
        rating: '4.8',
        reviewCount: 35,
        variants: [
          { name: 'Standard Pack', price: 2.00, inStock: false, attributes: { quantity: '4-pieces' } }
        ]
      },
      {
        name: 'Sticker Pack Abi edition',
        description: 'FREE sticker pack with "abi said yes" themed designs. Get this pack free with any t-shirt purchase!',
        price: '0.00',
        originalPrice: null,
        images: ['/assets/4.png'],
        category: 'Stickers',
        slug: 'sticker-pack-abi-edition',
        inStock: false,
        tags: ['stickers', 'free', 'abi', 'bonus', 'promotional'],
        rating: '5.0',
        reviewCount: 89,
        variants: [
          { name: 'Free Pack', price: 0.00, inStock: false, attributes: { quantity: '3-pieces', type: 'bonus' } }
        ]
      },
      {
        name: 'Sticker Pack Abla edition',
        description: 'FREE sticker pack with "abla said yes" themed designs. Get this pack free with any t-shirt purchase!',
        price: '0.00',
        originalPrice: null,
        images: ['/assets/1.png'],
        category: 'Stickers',
        slug: 'sticker-pack-abla-edition',
        inStock: false,
        tags: ['stickers', 'free', 'abla', 'bonus', 'promotional'],
        rating: '5.0',
        reviewCount: 76,
        variants: [
          { name: 'Free Pack', price: 0.00, inStock: false, attributes: { quantity: '3-pieces', type: 'bonus' } }
        ]
      },
      {
        name: 'Zhuregimde KTL Black',
        description: 'Black t-shirt with white graphic design. Premium quality oversized fit. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/2.png'],
        category: 'T-Shirts',
        slug: 'zhuregimde-ktl-black',
        inStock: true,
        tags: ['oversized', 'cotton', 'ktlian', 'black', 'graphic', 'sticker-bonus'],
        rating: '4.9',
        reviewCount: 42,
        variants: [
          { name: 'Small', price: 24.99, inStock: true, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: true, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: true, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: true, attributes: { size: 'XL' } }
        ]
      },
      {
        name: 'Zhuregimde KTL White',
        description: 'White t-shirt with black graphic design. Premium quality oversized fit. Includes FREE sticker pack!',
        price: '24.99',
        originalPrice: null,
        images: ['/assets/3.png'],
        category: 'T-Shirts',
        slug: 'zhuregimde-ktl-white',
            inStock: true,
        tags: ['oversized', 'cotton', 'ktlian', 'white', 'graphic', 'sticker-bonus'],
        rating: '4.8',
        reviewCount: 38,
        variants: [
          { name: 'Small', price: 24.99, inStock: true, attributes: { size: 'S' } },
          { name: 'Medium', price: 24.99, inStock: true, attributes: { size: 'M' } },
          { name: 'Large', price: 24.99, inStock: true, attributes: { size: 'L' } },
          { name: 'XL', price: 24.99, inStock: true, attributes: { size: 'XL' } }
        ]
      }
    ];

    // Insert products
    for (const product of ktlianProducts) {
      await db.insert(products).values(product);
    }

    console.log('✅ KTLIAN WEARS products seeded successfully!');
    console.log(`📦 Created ${ktlianProducts.length} products with variants`);
    console.log('🎉 Database ready for production use!');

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
