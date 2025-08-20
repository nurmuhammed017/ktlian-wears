import { NextRequest, NextResponse } from 'next/server';
import { constructWebhookEvent, getPaymentStatus } from '@/lib/payments/stripe';
import { 
  getPaymentByProviderId,
  updatePaymentStatus,
  updateOrderStatus,
  getOrderById
} from '@/lib/db/queries';
import { 
  createPaymentMethod,
  setDefaultPaymentMethod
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
    const event = constructWebhookEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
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

async function handlePaymentIntentSucceeded(paymentIntent: any) {
  try {
    console.log('Payment succeeded:', paymentIntent.id);

    // Find payment record
    const payment = await getPaymentByProviderId(paymentIntent.id);
    if (!payment) {
      console.error('Payment record not found:', paymentIntent.id);
      return;
    }

    // Update payment status
    await updatePaymentStatus(payment.id, 'succeeded');

    // Update order status to processing
    await updateOrderStatus(payment.orderId, 'processing');

    // Save payment method if requested
    if (payment.metadata?.savePaymentMethod && paymentIntent.payment_method) {
      await savePaymentMethod(paymentIntent);
    }

    console.log('Payment processing completed for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment success:', error);
  }
}

async function handlePaymentIntentFailed(paymentIntent: any) {
  try {
    console.log('Payment failed:', paymentIntent.id);

    // Find payment record
    const payment = await getPaymentByProviderId(paymentIntent.id);
    if (!payment) {
      console.error('Payment record not found:', paymentIntent.id);
      return;
    }

    // Update payment status
    await updatePaymentStatus(payment.id, 'failed');

    // Update order status back to pending
    await updateOrderStatus(payment.orderId, 'pending');

    console.log('Payment failure handled for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
}

async function handlePaymentIntentCanceled(paymentIntent: any) {
  try {
    console.log('Payment canceled:', paymentIntent.id);

    // Find payment record
    const payment = await getPaymentByProviderId(paymentIntent.id);
    if (!payment) {
      console.error('Payment record not found:', paymentIntent.id);
      return;
    }

    // Update payment status
    await updatePaymentStatus(payment.id, 'cancelled');

    // Update order status back to pending
    await updateOrderStatus(payment.orderId, 'pending');

    console.log('Payment cancellation handled for:', paymentIntent.id);

  } catch (error) {
    console.error('Error handling payment cancellation:', error);
  }
}

async function handlePaymentMethodAttached(paymentMethod: any) {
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

async function savePaymentMethod(paymentIntent: any) {
  try {
    if (!paymentIntent.payment_method || !paymentIntent.metadata?.customerId) {
      return;
    }

    const paymentMethod = paymentIntent.payment_method;
    const customerId = paymentIntent.metadata.customerId;

    // Create payment method record in database
    const paymentMethodData = {
      userId: paymentIntent.metadata.userId,
      type: paymentMethod.type,
      provider: 'stripe',
      providerId: paymentMethod.id,
      last4: paymentMethod.card?.last4,
      brand: paymentMethod.card?.brand,
      expiryMonth: paymentMethod.card?.exp_month,
      expiryYear: paymentMethod.card?.exp_year,
      isDefault: false, // Will be set to true if it's the first one
      metadata: {
        customerId,
        fingerprint: paymentMethod.card?.fingerprint,
      },
    };

    const savedPaymentMethod = await createPaymentMethod(paymentMethodData);

    // If this is the first payment method for the user, set it as default
    // You might want to add logic here to check if it's the first one

    console.log('Payment method saved:', savedPaymentMethod.id);

  } catch (error) {
    console.error('Error saving payment method:', error);
  }
}

// Handle GET requests (for webhook testing)
export async function GET() {
  return NextResponse.json({
    message: 'Webhook endpoint is active',
    timestamp: new Date().toISOString(),
  });
}
