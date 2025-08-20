import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser } from '@/lib/auth/session';
import { 
  getPaymentMethodsByUserId,
  createPaymentMethod,
  setDefaultPaymentMethod
} from '@/lib/db/queries';
import { 
  createPaymentMethod as createStripePaymentMethod,
  attachPaymentMethodToCustomer,
  getOrCreateCustomer
} from '@/lib/payments/stripe';

// Validation schemas
const createPaymentMethodSchema = z.object({
  type: z.enum(['card', 'paypal']),
  card: z.object({
    number: z.string().min(13).max(19),
    exp_month: z.number().min(1).max(12),
    exp_year: z.number().min(new Date().getFullYear()),
    cvc: z.string().min(3).max(4),
  }).optional(),
  billing_details: z.object({
    name: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.object({
      line1: z.string().optional(),
      line2: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postal_code: z.string().optional(),
      country: z.string().optional(),
    }).optional(),
  }).optional(),
  isDefault: z.boolean().default(false),
});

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

    // Get user's payment methods
    const paymentMethods = await getPaymentMethodsByUserId(session.user.id);

    return NextResponse.json({
      success: true,
      data: paymentMethods,
    });

  } catch (error) {
    console.error('Error fetching payment methods:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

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
    const validatedData = createPaymentMethodSchema.parse(body);

    // Get or create Stripe customer
    const customer = await getOrCreateCustomer(
      session.user.email,
      `${session.user.firstName} ${session.user.lastName}`,
      session.user.phone || undefined
    );

    // Create payment method in Stripe
    const stripePaymentMethod = await createStripePaymentMethod(
      validatedData.type,
      validatedData.card,
      validatedData.billing_details
    );

    // Attach payment method to customer
    await attachPaymentMethodToCustomer(stripePaymentMethod.id, customer.id);

    // Create payment method record in database
    const paymentMethodData = {
      userId: session.user.id,
      type: validatedData.type,
      provider: 'stripe',
      providerId: stripePaymentMethod.id,
      last4: stripePaymentMethod.card?.last4,
      brand: stripePaymentMethod.card?.brand,
      expiryMonth: stripePaymentMethod.card?.exp_month,
      expiryYear: stripePaymentMethod.card?.exp_year,
      isDefault: validatedData.isDefault,
      metadata: {
        customerId: customer.id,
        fingerprint: stripePaymentMethod.card?.fingerprint,
      },
    };

    const paymentMethod = await createPaymentMethod(paymentMethodData);

    // If this is set as default, update other payment methods
    if (validatedData.isDefault) {
      await setDefaultPaymentMethod(session.user.id, paymentMethod.id);
    }

    return NextResponse.json({
      success: true,
      data: paymentMethod,
      message: 'Payment method created successfully',
    }, { status: 201 });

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

    console.error('Error creating payment method:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
