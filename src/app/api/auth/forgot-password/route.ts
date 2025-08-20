import { NextRequest, NextResponse } from 'next/server';
import { forgotPasswordSchema } from '@/lib/auth/validation';
import { getUserByEmail } from '@/lib/db/queries';
import { generateToken } from '@/lib/auth/jwt';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate input using Zod schema
    const validationResult = forgotPasswordSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: validationResult.error.issues 
        },
        { status: 400 }
      );
    }
    
    const { email } = validationResult.data;
    
    // Check if user exists
    const user = await getUserByEmail(email);
    
    // Always return success to prevent email enumeration attacks
    // In a real application, you would send an email here
    
    if (user) {
      // Generate reset token
      const resetToken = generateToken({
        userId: user.id,
        email: user.email
      });
      
      // In a real application, you would:
      // 1. Store the reset token in the database with expiration
      // 2. Send an email with the reset link
      // 3. Use a proper email service (SendGrid, AWS SES, etc.)
      
      console.log('Password reset token for', email, ':', resetToken);
    }
    
    return NextResponse.json(
      { 
        message: 'If an account with that email exists, a password reset link has been sent.'
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Forgot password error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
