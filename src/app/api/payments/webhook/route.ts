import { NextRequest, NextResponse } from 'next/server';
import { constructWebhookEvent /* , getPaymentStatus */ } from '@/lib/payments/stripe';
import { 
  getOrderByPaymentProviderId,
  updateOrderPaymentStatus,
  updateOrderStatus
} from '@/lib/db/queries';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  try {
    // Verify webhook signature
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.warn('STRIPE_WEBHOOK_SECRET not set, skipping webhook verification');
      return NextResponse.json({ received: true });
    }
    
    const event = constructWebhookEvent(
      body,
      signature,
      webhookSecret
    );

    console.log('Webhook event received:', event.type);

    // Handle different event types
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object);
        break;

      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object);
        break;

      case 'payment_intent.canceled':
        await handlePaymentIntentCanceled(event.data.object);
        break;

      case 'payment_method.attached':
        await handlePaymentMethodAttached(event.data.object);
        break;

      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        // Handle subscription events if needed
        console.log('Subscription event:', event.type);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }
}

async function handlePaymentIntentSucceeded(paymentIntent: { id: string }) {
  try {
    console.log('Payment succeeded:', paymentIntent.id);

    // Find order by payment provider ID
    const order = await getOrderByPaymentProviderId(paymentIntent.id);
    if (!order) {
      console.error('Order not found for payment:', paymentIntent.id);
      return;
    }

    // Update order payment status
    await updateOrderPaymentStatus(
      order.id,
      'succeeded',
      'stripe',
      paymentIntent.id
    );

    // Update order status to processing
    await updateOrderStatus(order.id, 'processing');

    console.log('Payment processing completed for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment success:', error);
  }
}

async function handlePaymentIntentFailed(paymentIntent: { id: string }) {
  try {
    console.log('Payment failed:', paymentIntent.id);

    // Find order by payment provider ID
    const order = await getOrderByPaymentProviderId(paymentIntent.id);
    if (!order) {
      console.error('Order not found for payment:', paymentIntent.id);
      return;
    }

    // Update order payment status
    await updateOrderPaymentStatus(
      order.id,
      'failed',
      'stripe',
      paymentIntent.id
    );

    // Update order status back to pending
    await updateOrderStatus(order.id, 'pending');

    console.log('Payment failure handled for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
}

async function handlePaymentIntentCanceled(paymentIntent: { id: string }) {
  try {
    console.log('Payment canceled:', paymentIntent.id);

    // Find order by payment provider ID
    const order = await getOrderByPaymentProviderId(paymentIntent.id);
    if (!order) {
      console.error('Order not found for payment:', paymentIntent.id);
      return;
    }

    // Update order payment status
    await updateOrderPaymentStatus(
      order.id,
      'cancelled',
      'stripe',
      paymentIntent.id
    );

    // Update order status back to pending
    await updateOrderStatus(order.id, 'pending');

    console.log('Payment cancellation handled for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment cancellation:', error);
  }
}

async function handlePaymentMethodAttached(paymentMethod: { id: string; customer: unknown }) {
  try {
    console.log('Payment method attached:', paymentMethod.id);

    // This event is triggered when a payment method is attached to a customer
    // You can use this to sync payment methods to your database if needed
    
    // For now, we'll just log it
    console.log('Payment method attached to customer:', paymentMethod.customer);

  } catch (error) {
    console.error('Error handling payment method attachment:', error);
  }
}

// Handle GET requests (for webhook testing)
export async function GET() {
  return NextResponse.json({
    message: 'Webhook endpoint is active',
    timestamp: new Date().toISOString(),
  });
}
