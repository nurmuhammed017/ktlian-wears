import 'dotenv/config';
import { hashPassword, verifyPassword, validatePasswordStrength } from '../lib/auth/password';
import { generateToken, verifyToken, isTokenExpired } from '../lib/auth/jwt';
import { validateEmail, validatePassword, getPasswordStrengthScore } from '../lib/auth/validation';

async function testAuthUtilities() {
  console.log('🧪 Testing Authentication Utilities...\n');

  try {
    // Test password hashing
    console.log('1. Testing Password Hashing:');
    const testPassword = 'TestPassword123!';
    const hashedPassword = await hashPassword(testPassword);
    console.log('✅ Password hashed successfully');
    
    const isValidPassword = await verifyPassword(testPassword, hashedPassword);
    console.log('✅ Password verification:', isValidPassword ? 'PASSED' : 'FAILED');
    
    const isInvalidPassword = await verifyPassword('wrongpassword', hashedPassword);
    console.log('✅ Invalid password rejection:', !isInvalidPassword ? 'PASSED' : 'FAILED');

    // Test password strength validation
    console.log('\n2. Testing Password Strength Validation:');
    const weakPassword = '123';
    const strongPassword = 'MyStr0ngP@ssw0rd!';
    
    const weakValidation = validatePasswordStrength(weakPassword);
    console.log('✅ Weak password rejected:', !weakValidation.isValid ? 'PASSED' : 'FAILED');
    
    const strongValidation = validatePasswordStrength(strongPassword);
    console.log('✅ Strong password accepted:', strongValidation.isValid ? 'PASSED' : 'FAILED');

    // Test JWT tokens
    console.log('\n3. Testing JWT Tokens:');
    const testUser = { userId: 'test-user-123', email: 'test@example.com' };
    const token = generateToken(testUser);
    console.log('✅ Token generated successfully');
    
    const decodedToken = verifyToken(token);
    console.log('✅ Token verification:', decodedToken.userId === testUser.userId ? 'PASSED' : 'FAILED');
    
    const tokenExpired = isTokenExpired(token);
    console.log('✅ Token expiration check:', !tokenExpired ? 'PASSED' : 'FAILED');

    // Test email validation
    console.log('\n4. Testing Email Validation:');
    const validEmail = 'user@example.com';
    const invalidEmail = 'invalid-email';
    
    const validEmailCheck = validateEmail(validEmail);
    console.log('✅ Valid email accepted:', validEmailCheck.isValid ? 'PASSED' : 'FAILED');
    
    const invalidEmailCheck = validateEmail(invalidEmail);
    console.log('✅ Invalid email rejected:', !invalidEmailCheck.isValid ? 'PASSED' : 'FAILED');

    // Test password validation with Zod
    console.log('\n5. Testing Zod Password Validation:');
    const zodWeakPassword = validatePassword('weak');
    console.log('✅ Zod weak password rejected:', !zodWeakPassword.isValid ? 'PASSED' : 'FAILED');
    
    const zodStrongPassword = validatePassword('MyStr0ngP@ssw0rd!');
    console.log('✅ Zod strong password accepted:', zodStrongPassword.isValid ? 'PASSED' : 'FAILED');

    // Test password strength scoring
    console.log('\n6. Testing Password Strength Scoring:');
    const weakScore = getPasswordStrengthScore('123456');
    const strongScore = getPasswordStrengthScore('MyStr0ngP@ssw0rd!');
    
    console.log('✅ Weak password score:', weakScore.score, '(' + weakScore.feedback + ')');
    console.log('✅ Strong password score:', strongScore.score, '(' + strongScore.feedback + ')');
    console.log('✅ Scoring system:', weakScore.score < strongScore.score ? 'PASSED' : 'FAILED');

    console.log('\n🎉 All authentication utilities tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Authentication utilities test failed:', error);
    process.exit(1);
  }
}

testAuthUtilities();
