import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser } from '@/lib/auth/session';
import { 
  confirmPaymentIntent,
  getPaymentIntent,
  getPaymentStatus
} from '@/lib/payments/stripe';
import { 
  getPaymentByProviderId,
  updatePaymentStatus,
  updateOrderStatus,
  getOrderById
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
    const session = await getSessionWithUser(request);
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

    // Find payment record in database
    const payment = await getPaymentByProviderId(paymentIntent.id);
    if (!payment) {
      return NextResponse.json(
        { error: 'Payment record not found' },
        { status: 404 }
      );
    }

    // Check if user owns this payment
    const order = await getOrderById(payment.orderId);
    if (!order || order.userId !== session.user.id) {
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
    const status = getPaymentStatus(confirmedPaymentIntent);

    // Update payment status in database
    await updatePaymentStatus(payment.id, status);

    // Update order status based on payment status
    if (status === 'succeeded') {
      await updateOrderStatus(payment.orderId, 'processing');
    } else if (status === 'failed' || status === 'cancelled') {
      await updateOrderStatus(payment.orderId, 'pending');
    }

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
          details: error.errors 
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
    const session = await getSessionWithUser(request);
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

    // Find payment record in database
    const payment = await getPaymentByProviderId(paymentIntent.id);
    if (!payment) {
      return NextResponse.json(
        { error: 'Payment record not found' },
        { status: 404 }
      );
    }

    // Check if user owns this payment
    const order = await getOrderById(payment.orderId);
    if (!order || order.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Get payment status
    const status = getPaymentStatus(paymentIntent);

    return NextResponse.json({
      success: true,
      data: {
        paymentIntentId: paymentIntent.id,
        status: paymentIntent.status,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        created: paymentIntent.created,
        orderId: payment.orderId,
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
