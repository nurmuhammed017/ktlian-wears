import 'dotenv/config';

const BASE_URL = 'http://localhost:3000/api/auth';

// Test data
const testUser = {
  email: 'test@example.com',
  password: 'MyStr0ngP@ssw0rd!',
  firstName: 'Test',
  lastName: 'User'
};

const testLogin = {
  email: 'test@example.com',
  password: 'MyStr0ngP@ssw0rd!'
};

async function testAPI() {
  console.log('🧪 Testing Authentication API Endpoints...\n');

  try {
    // Test 1: User Registration
    console.log('1. Testing User Registration:');
    const registerResponse = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    
    const registerData = await registerResponse.json();
    console.log('Status:', registerResponse.status);
    console.log('Response:', registerData);
    console.log('✅ Registration test completed\n');

    // Test 2: User Login
    console.log('2. Testing User Login:');
    const loginResponse = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testLogin)
    });
    
    const loginData = await loginResponse.json();
    console.log('Status:', loginResponse.status);
    console.log('Response:', loginData);
    console.log('✅ Login test completed\n');

    // Test 3: Get User Profile (requires authentication)
    console.log('3. Testing Get User Profile:');
    const profileResponse = await fetch(`${BASE_URL}/profile`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    const profileData = await profileResponse.json();
    console.log('Status:', profileResponse.status);
    console.log('Response:', profileData);
    console.log('✅ Profile test completed\n');

    // Test 4: Forgot Password
    console.log('4. Testing Forgot Password:');
    const forgotResponse = await fetch(`${BASE_URL}/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email })
    });
    
    const forgotData = await forgotResponse.json();
    console.log('Status:', forgotResponse.status);
    console.log('Response:', forgotData);
    console.log('✅ Forgot password test completed\n');

    // Test 5: User Logout
    console.log('5. Testing User Logout:');
    const logoutResponse = await fetch(`${BASE_URL}/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    
    const logoutData = await logoutResponse.json();
    console.log('Status:', logoutResponse.status);
    console.log('Response:', logoutData);
    console.log('✅ Logout test completed\n');

    console.log('🎉 All API endpoint tests completed!');
    console.log('\n📝 Note: Some tests may fail due to missing cookies/sessions.');
    console.log('   This is expected when testing without a browser environment.');
    
  } catch (error) {
    console.error('❌ API test failed:', error);
  }
}

// Helper function to test with cookies
// async function testWithCookies() {
  // console.log('🍪 Testing with Cookie Management...\n');
  
  // // This would require a more complex setup with cookie handling
  // // For now, we'll just show the structure
  // console.log('To test with cookies, you would need to:');
  // console.log('1. Extract cookies from login response');
  // console.log('2. Include cookies in subsequent requests');
  // console.log('3. Test authenticated endpoints');
// }

testAPI();
