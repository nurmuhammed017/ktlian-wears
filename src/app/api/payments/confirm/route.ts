import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser, getSessionToken } from '@/lib/auth/session';
import { 
  confirmPaymentIntent,
  getPaymentIntent,
  getPaymentStatus
} from '@/lib/payments/stripe';
import { 
  getOrderByPaymentProviderId,
  updateOrderPaymentStatus,
  updateOrderStatus
} from '@/lib/db/queries';

// Validation schemas
const confirmPaymentSchema = z.object({
  paymentIntentId: z.string(),
  paymentMethodId: z.string().optional(),
  returnUrl: z.string().url().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Get authenticated user
    const token = getSessionToken();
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
    const validatedData = confirmPaymentSchema.parse(body);

    // Get payment intent from Stripe
    const paymentIntent = await getPaymentIntent(validatedData.paymentIntentId);

    // Find order by payment provider ID
    const order = await getOrderByPaymentProviderId(paymentIntent.id);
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

    // Confirm payment intent
    const confirmedPaymentIntent = await confirmPaymentIntent(
      validatedData.paymentIntentId,
      validatedData.paymentMethodId,
      validatedData.returnUrl
    );

    // Get payment status
    // const _status = getPaymentStatus(confirmedPaymentIntent);

    // Update order payment status
    await updateOrderPaymentStatus(
      order.id,
      'processing', // Using hardcoded status for now
      'stripe',
      paymentIntent.id
    );

    // Update order status based on payment status
    // Note: Using hardcoded status since payment status logic is commented out
    await updateOrderStatus(order.id, 'processing');

    return NextResponse.json({
      success: true,
      data: {
        paymentIntentId: confirmedPaymentIntent.id,
        status: confirmedPaymentIntent.status,
        clientSecret: confirmedPaymentIntent.client_secret,
        requiresAction: confirmedPaymentIntent.status === 'requires_action',
        nextAction: confirmedPaymentIntent.next_action,
      },
      message: 'Payment confirmed successfully',
    });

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

    console.error('Error confirming payment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Get payment status
export async function GET(request: NextRequest) {
  try {
    // Get authenticated user
    const token = getSessionToken();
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

    const { searchParams } = new URL(request.url);
    const paymentIntentId = searchParams.get('payment_intent_id');

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: 'Payment intent ID is required' },
        { status: 400 }
      );
    }

    // Get payment intent from Stripe
    const paymentIntent = await getPaymentIntent(paymentIntentId);

    // Find order by payment provider ID
    const order = await getOrderByPaymentProviderId(paymentIntent.id);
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

    // Get payment status
    // const status = getPaymentStatus(paymentIntent);

    return NextResponse.json({
      success: true,
      data: {
        paymentIntentId: paymentIntent.id,
        status: paymentIntent.status,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        created: paymentIntent.created,
        orderId: order.id,
        orderNumber: order.orderNumber,
      },
    });

  } catch (error) {
    console.error('Error getting payment status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
