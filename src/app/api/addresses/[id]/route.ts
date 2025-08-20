import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser } from '@/lib/auth/session';
import { 
  getAddressById, 
  updateAddress, 
  deleteAddress,
  setDefaultAddress
} from '@/lib/db/queries';

// Validation schemas
const updateAddressSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(100).optional(),
  lastName: z.string().min(1, 'Last name is required').max(100).optional(),
  company: z.string().max(255).optional(),
  address1: z.string().min(1, 'Address is required').max(255).optional(),
  address2: z.string().max(255).optional(),
  city: z.string().min(1, 'City is required').max(100).optional(),
  state: z.string().min(1, 'State is required').max(100).optional(),
  postalCode: z.string().min(1, 'Postal code is required').max(20).optional(),
  country: z.string().min(1, 'Country is required').max(100).optional(),
  phone: z.string().max(20).optional(),
  isDefault: z.boolean().optional(),
});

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

    const addressId = params.id;

    // Get address
    const address = await getAddressById(addressId);
    
    if (!address) {
      return NextResponse.json(
        { error: 'Address not found' },
        { status: 404 }
      );
    }

    // Check if user owns this address
    if (address.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      data: address,
    });

  } catch (error) {
    console.error('Error fetching address:', error);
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

    const addressId = params.id;
    const body = await request.json();

    // Validate request body
    const validatedData = updateAddressSchema.parse(body);

    // Check if address exists and user owns it
    const existingAddress = await getAddressById(addressId);
    if (!existingAddress) {
      return NextResponse.json(
        { error: 'Address not found' },
        { status: 404 }
      );
    }

    if (existingAddress.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Update address
    const updatedAddress = await updateAddress(addressId, validatedData);

    // If setting as default, update other addresses
    if (validatedData.isDefault) {
      await setDefaultAddress(session.user.id, addressId, existingAddress.type);
    }

    return NextResponse.json({
      success: true,
      data: updatedAddress,
      message: 'Address updated successfully',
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

    console.error('Error updating address:', error);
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

    const addressId = params.id;

    // Check if address exists and user owns it
    const existingAddress = await getAddressById(addressId);
    if (!existingAddress) {
      return NextResponse.json(
        { error: 'Address not found' },
        { status: 404 }
      );
    }

    if (existingAddress.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Delete the address
    await deleteAddress(addressId);

    return NextResponse.json({
      success: true,
      message: 'Address deleted successfully',
    });

  } catch (error) {
    console.error('Error deleting address:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
