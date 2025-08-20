import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionWithUser } from '@/lib/auth/session';
import { 
  createAddress, 
  getAddressesByUserId,
  setDefaultAddress
} from '@/lib/db/queries';

// Validation schemas
const createAddressSchema = z.object({
  type: z.enum(['billing', 'shipping']),
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  company: z.string().max(255).optional(),
  address1: z.string().min(1, 'Address is required').max(255),
  address2: z.string().max(255).optional(),
  city: z.string().min(1, 'City is required').max(100),
  state: z.string().min(1, 'State is required').max(100),
  postalCode: z.string().min(1, 'Postal code is required').max(20),
  country: z.string().min(1, 'Country is required').max(100),
  phone: z.string().max(20).optional(),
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

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') as 'billing' | 'shipping' | null;

    // Get user's addresses
    const addresses = await getAddressesByUserId(session.user.id, type);

    return NextResponse.json({
      success: true,
      data: addresses,
    });

  } catch (error) {
    console.error('Error fetching addresses:', error);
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
    const validatedData = createAddressSchema.parse(body);

    // Create address
    const addressData = {
      ...validatedData,
      userId: session.user.id,
    };

    const address = await createAddress(addressData);

    // If this is set as default, update other addresses
    if (validatedData.isDefault) {
      await setDefaultAddress(session.user.id, address.id, validatedData.type);
    }

    return NextResponse.json({
      success: true,
      data: address,
      message: 'Address created successfully',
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

    console.error('Error creating address:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
