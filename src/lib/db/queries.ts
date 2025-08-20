import { eq, and, desc, asc, sql, count } from 'drizzle-orm';
import { db } from './index';
import {
  users,
  orders,
  orderItems,
  addresses,
  paymentMethods,
  payments,
  products,
  productVariants,
  type Order,
  type NewOrder,
  type OrderItem,
  type NewOrderItem,
  type Address,
  type NewAddress,
  type PaymentMethod,
  type NewPaymentMethod,
  type Payment,
  type NewPayment,
  type Product,
  type NewProduct,
  type ProductVariant,
  type NewProductVariant,
} from './schema';

// ============================================================================
// ORDER QUERIES
// ============================================================================

export async function createOrder(orderData: NewOrder, orderItemsData: Omit<NewOrderItem, 'orderId'>[]) {
  return await db.transaction(async (tx) => {
    // Create the order
    const [order] = await tx.insert(orders).values(orderData).returning();
    
    // Create order items
    const items = await tx.insert(orderItems).values(
      orderItemsData.map(item => ({ ...item, orderId: order.id }))
    ).returning();
    
    return { order, items };
  });
}

export async function getOrderById(orderId: string) {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderId));
  
  return order;
}

export async function getOrderWithDetails(orderId: string) {
  const order = await getOrderById(orderId);
  if (!order) return null;

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, orderId));

  const orderPayments = await db
    .select()
    .from(payments)
    .where(eq(payments.orderId, orderId));

  return {
    ...order,
    items,
    payments: orderPayments,
  };
}

export async function getOrdersByUserId(userId: string, limit = 10, offset = 0) {
  const ordersList = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))
    .limit(limit)
    .offset(offset);

  return ordersList;
}

export async function getOrdersCountByUserId(userId: string) {
  const [{ value }] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.userId, userId));
  
  return value;
}

export async function updateOrderStatus(orderId: string, status: Order['status']) {
  const [order] = await db
    .update(orders)
    .set({ 
      status, 
      updatedAt: new Date() 
    })
    .where(eq(orders.id, orderId))
    .returning();
  
  return order;
}

export async function getOrderByOrderNumber(orderNumber: string) {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber));
  
  return order;
}

// ============================================================================
// ADDRESS QUERIES
// ============================================================================

export async function createAddress(addressData: NewAddress) {
  const [address] = await db
    .insert(addresses)
    .values(addressData)
    .returning();
  
  return address;
}

export async function getAddressById(addressId: string) {
  const [address] = await db
    .select()
    .from(addresses)
    .where(eq(addresses.id, addressId));
  
  return address;
}

export async function getAddressesByUserId(userId: string, type?: Address['type']) {
  if (type) {
    return await db
      .select()
      .from(addresses)
      .where(and(eq(addresses.userId, userId), eq(addresses.type, type)))
      .orderBy(desc(addresses.isDefault), desc(addresses.createdAt));
  }
  
  return await db
    .select()
    .from(addresses)
    .where(eq(addresses.userId, userId))
    .orderBy(desc(addresses.isDefault), desc(addresses.createdAt));
}

export async function updateAddress(addressId: string, addressData: Partial<NewAddress>) {
  const [address] = await db
    .update(addresses)
    .set({ 
      ...addressData, 
      updatedAt: new Date() 
    })
    .where(eq(addresses.id, addressId))
    .returning();
  
  return address;
}

export async function deleteAddress(addressId: string) {
  await db
    .delete(addresses)
    .where(eq(addresses.id, addressId));
}

export async function setDefaultAddress(userId: string, addressId: string, type: Address['type']) {
  return await db.transaction(async (tx) => {
    // Remove default from all addresses of this type for this user
    await tx
      .update(addresses)
      .set({ isDefault: false })
      .where(and(
        eq(addresses.userId, userId),
        eq(addresses.type, type)
      ));
    
    // Set the new default address
    const [address] = await tx
      .update(addresses)
      .set({ isDefault: true })
      .where(eq(addresses.id, addressId))
      .returning();
    
    return address;
  });
}

// ============================================================================
// PAYMENT METHOD QUERIES
// ============================================================================

export async function createPaymentMethod(paymentMethodData: NewPaymentMethod) {
  const [paymentMethod] = await db
    .insert(paymentMethods)
    .values(paymentMethodData)
    .returning();
  
  return paymentMethod;
}

export async function getPaymentMethodById(paymentMethodId: string) {
  const [paymentMethod] = await db
    .select()
    .from(paymentMethods)
    .where(eq(paymentMethods.id, paymentMethodId));
  
  return paymentMethod;
}

export async function getPaymentMethodsByUserId(userId: string) {
  return await db
    .select()
    .from(paymentMethods)
    .where(eq(paymentMethods.userId, userId))
    .orderBy(desc(paymentMethods.isDefault), desc(paymentMethods.createdAt));
}

export async function updatePaymentMethod(paymentMethodId: string, paymentMethodData: Partial<NewPaymentMethod>) {
  const [paymentMethod] = await db
    .update(paymentMethods)
    .set({ 
      ...paymentMethodData, 
      updatedAt: new Date() 
    })
    .where(eq(paymentMethods.id, paymentMethodId))
    .returning();
  
  return paymentMethod;
}

export async function deletePaymentMethod(paymentMethodId: string) {
  await db
    .delete(paymentMethods)
    .where(eq(paymentMethods.id, paymentMethodId));
}

export async function setDefaultPaymentMethod(userId: string, paymentMethodId: string) {
  return await db.transaction(async (tx) => {
    // Remove default from all payment methods for this user
    await tx
      .update(paymentMethods)
      .set({ isDefault: false })
      .where(eq(paymentMethods.userId, userId));
    
    // Set the new default payment method
    const [paymentMethod] = await tx
      .update(paymentMethods)
      .set({ isDefault: true })
      .where(eq(paymentMethods.id, paymentMethodId))
      .returning();
    
    return paymentMethod;
  });
}

// ============================================================================
// PAYMENT QUERIES
// ============================================================================

export async function createPayment(paymentData: NewPayment) {
  const [payment] = await db
    .insert(payments)
    .values(paymentData)
    .returning();
  
  return payment;
}

export async function getPaymentById(paymentId: string) {
  const [payment] = await db
      .select()
    .from(payments)
    .where(eq(payments.id, paymentId));
  
  return payment;
}

export async function getPaymentsByOrderId(orderId: string) {
  return await db
    .select()
    .from(payments)
    .where(eq(payments.orderId, orderId))
    .orderBy(desc(payments.createdAt));
}

export async function updatePaymentStatus(paymentId: string, status: Payment['status']) {
  const [payment] = await db
    .update(payments)
    .set({ 
      status, 
      updatedAt: new Date() 
    })
    .where(eq(payments.id, paymentId))
    .returning();
  
  return payment;
}

export async function getPaymentByProviderId(providerPaymentId: string) {
  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.providerPaymentId, providerPaymentId));
  
  return payment;
}

// ============================================================================
// PRODUCT QUERIES
// ============================================================================

export async function createProduct(productData: NewProduct) {
  const [product] = await db
    .insert(products)
    .values(productData)
    .returning();
  
  return product;
}

export async function getProductById(productId: string) {
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId));
  
  return product;
}

export async function getProductBySlug(slug: string) {
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug));
  
  return product;
}

export async function getProducts(limit = 20, offset = 0) {
  return await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function createProductVariant(variantData: NewProductVariant) {
  const [variant] = await db
    .insert(productVariants)
    .values(variantData)
    .returning();
  
  return variant;
}

export async function getProductVariantById(variantId: string) {
  const [variant] = await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.id, variantId));
  
  return variant;
}

export async function getProductVariantsByProductId(productId: string) {
  return await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.productId, productId))
    .orderBy(asc(productVariants.name));
}

// ============================================================================
// UTILITY QUERIES
// ============================================================================

export async function generateOrderNumber(): Promise<string> {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

export async function checkProductStock(productId: string, variantId?: string, quantity = 1): Promise<boolean> {
  if (variantId) {
    const variant = await getProductVariantById(variantId);
    return variant ? (variant.inStock ?? false) && quantity <= 999 : false; // Assuming max quantity of 999
  } else {
    const product = await getProductById(productId);
    return product ? (product.inStock ?? false) && quantity <= 999 : false;
  }
}

export async function getUserWithAddresses(userId: string) {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user.length) return null;

  const userAddresses = await getAddressesByUserId(userId);
  
  return {
    ...user[0],
    addresses: userAddresses,
  };
}
