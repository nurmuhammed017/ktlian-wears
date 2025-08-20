import { NextRequest, NextResponse } from 'next/server';
import { resetPasswordSchema } from '@/lib/auth/validation';
import { hashPassword, validatePasswordStrength } from '@/lib/auth/password';
import { verifyToken } from '@/lib/auth/jwt';
import { getUserById, updateUser } from '@/lib/db/queries';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate input using Zod schema
    const validationResult = resetPasswordSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: validationResult.error.issues 
        },
        { status: 400 }
      );
    }
    
    const { token, password } = validationResult.data;
    
    // Verify reset token
    let userId: string;
    try {
      const decodedToken = verifyToken(token);
      userId = decodedToken.userId;
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid or expired reset token' },
        { status: 400 }
      );
    }
    
    // Get user by ID
    const user = await getUserById(userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Validate password strength
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { 
          error: 'Password does not meet security requirements',
          details: passwordValidation.errors 
        },
        { status: 400 }
      );
    }
    
    // Hash new password
    const hashedPassword = await hashPassword(password);
    
    // Update user password
    await updateUser(userId, { password: hashedPassword });
    
    return NextResponse.json(
      { message: 'Password reset successfully' },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Reset password error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
