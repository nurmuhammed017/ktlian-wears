import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser, getSessionToken } from '@/lib/auth/session';
import { 
  createPaymentIntent,
  getOrCreateCustomer,
  formatAmountForStripe
} from '@/lib/payments/stripe';
import { 
  getOrderById,
  updateOrderPaymentStatus
} from '@/lib/db/queries';

// Validation schemas
const createPaymentIntentSchema = z.object({
  orderId: z.string().uuid(),
  paymentMethodType: z.enum(['card', 'paypal']).default('card'),
  savePaymentMethod: z.boolean().default(false),
  returnUrl: z.string().url().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Get authenticated user
    const token = await getSessionToken();
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    const session = await getSessionWithUser(token);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate request body
    const validatedData = createPaymentIntentSchema.parse(body);

    // Get order details
    const order = await getOrderById(validatedData.orderId);
    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if user owns this order
    if (order.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Check if order is in pending status
    if (order.status !== 'pending') {
      return NextResponse.json(
        { error: 'Order is not in pending status' },
        { status: 400 }
      );
    }

    // Get or create Stripe customer
    const customer = await getOrCreateCustomer(
      session.user.email,
      `${session.user.firstName} ${session.user.lastName}`,
      session.user.phone || undefined
    );

    // Create payment intent metadata
    const metadata = {
      orderId: order.id,
      orderNumber: order.orderNumber,
      userId: session.user.id,
      customerId: customer.id,
      savePaymentMethod: validatedData.savePaymentMethod.toString(),
    };

    // Create payment intent
    const paymentIntent = await createPaymentIntent(
      Number(order.total),
      order.currency.toLowerCase(),
      metadata
    );

    // Update order with payment information
    await updateOrderPaymentStatus(
      order.id,
      'pending',
      'stripe',
      paymentIntent.id
    );

    return NextResponse.json({
      success: true,
      data: {
        paymentIntentId: paymentIntent.id,
        clientSecret: paymentIntent.client_secret,
        amount: formatAmountForStripe(Number(order.total)),
        currency: order.currency,
        orderId: order.id,
        orderNumber: order.orderNumber,
        customerId: customer.id,
      },
      message: 'Payment intent created successfully',
    }, { status: 201 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation error', 
          details: error.issues 
        },
        { status: 400 }
      );
    }

    console.error('Error creating payment intent:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
