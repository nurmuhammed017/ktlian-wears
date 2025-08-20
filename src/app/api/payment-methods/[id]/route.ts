import { NextRequest, NextResponse } from 'next/server';
import { getSessionWithUser } from '@/lib/auth/session';
import { 
  getPaymentMethodById,
  updatePaymentMethod,
  deletePaymentMethod,
  setDefaultPaymentMethod
} from '@/lib/db/queries';
import { detachPaymentMethod } from '@/lib/payments/stripe';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get authenticated user
    const session = await getSessionWithUser(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const paymentMethodId = params.id;

    // Get payment method
    const paymentMethod = await getPaymentMethodById(paymentMethodId);
    
    if (!paymentMethod) {
      return NextResponse.json(
        { error: 'Payment method not found' },
        { status: 404 }
      );
    }

    // Check if user owns this payment method
    if (paymentMethod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      data: paymentMethod,
    });

  } catch (error) {
    console.error('Error fetching payment method:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get authenticated user
    const session = await getSessionWithUser(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const paymentMethodId = params.id;
    const body = await request.json();

    // Check if payment method exists and user owns it
    const existingPaymentMethod = await getPaymentMethodById(paymentMethodId);
    if (!existingPaymentMethod) {
      return NextResponse.json(
        { error: 'Payment method not found' },
        { status: 404 }
      );
    }

    if (existingPaymentMethod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Update payment method
    const updatedPaymentMethod = await updatePaymentMethod(paymentMethodId, body);

    // If setting as default, update other payment methods
    if (body.isDefault) {
      await setDefaultPaymentMethod(session.user.id, paymentMethodId);
    }

    return NextResponse.json({
      success: true,
      data: updatedPaymentMethod,
      message: 'Payment method updated successfully',
    });

  } catch (error) {
    console.error('Error updating payment method:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get authenticated user
    const session = await getSessionWithUser(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const paymentMethodId = params.id;

    // Check if payment method exists and user owns it
    const existingPaymentMethod = await getPaymentMethodById(paymentMethodId);
    if (!existingPaymentMethod) {
      return NextResponse.json(
        { error: 'Payment method not found' },
        { status: 404 }
      );
    }

    if (existingPaymentMethod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Detach payment method from Stripe customer
    try {
      await detachPaymentMethod(existingPaymentMethod.providerId);
    } catch (error) {
      console.error('Error detaching payment method from Stripe:', error);
      // Continue with deletion even if Stripe detachment fails
    }

    // Delete payment method from database
    await deletePaymentMethod(paymentMethodId);

    return NextResponse.json({
      success: true,
      message: 'Payment method deleted successfully',
    });

  } catch (error) {
    console.error('Error deleting payment method:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
