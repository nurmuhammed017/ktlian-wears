import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { updateUser } from '@/lib/db/queries';
import { updateProfileSchema } from '@/lib/auth/validation';

// GET - Get current user profile
export async function GET() {
  console.log('🔍 [PROFILE-API] Starting profile request...');
  try {
    // Get current authenticated user
    console.log('🔍 [PROFILE-API] Getting current user...');
    const user = await getCurrentUser();
    console.log('🔍 [PROFILE-API] Current user result:', user);
    
    if (!user) {
      console.log('❌ [PROFILE-API] No user found, returning 401');
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Return user data without sensitive information but include role
    const userResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,  // Include role for admin checking
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    
    console.log('✅ [PROFILE-API] Returning user data:', userResponse);
    return NextResponse.json(
      { success: true, user: userResponse },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('❌ [PROFILE-API] Get profile error:', error);
    
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update user profile
export async function PUT(request: NextRequest) {
  try {
    // Get current authenticated user
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await request.json();
    
    // Validate input using Zod schema
    const validationResult = updateProfileSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: validationResult.error.issues 
        },
        { status: 400 }
      );
    }
    
    const { firstName, lastName, email } = validationResult.data;
    
    // Prepare update data
    const updateData: Partial<{ firstName: string; lastName: string; email: string }> = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (email !== undefined) updateData.email = email;
    
    // Update user in database
    const updatedUser = await updateUser(user.id, updateData);
    
    // Return updated user data without sensitive information
    const userResponse = {
      id: updatedUser.id,
      email: updatedUser.email,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt
    };
    
    return NextResponse.json(
      { 
        message: 'Profile updated successfully',
        user: userResponse
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Update profile error:', error);
    
    // Handle specific database errors
    if (error instanceof Error) {
      if (error.message.includes('duplicate key')) {
        return NextResponse.json(
          { error: 'Email already exists' },
          { status: 409 }
        );
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
