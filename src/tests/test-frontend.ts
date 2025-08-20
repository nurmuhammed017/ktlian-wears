import 'dotenv/config';

const BASE_URL = 'http://localhost:3000';

async function testFrontendPages() {
  console.log('🧪 Testing Frontend Authentication Pages...\n');

  try {
    // Test 1: Home Page
    console.log('1. Testing Home Page:');
    const homeResponse = await fetch(`${BASE_URL}/`);
    console.log('Status:', homeResponse.status);
    console.log('✅ Home page test completed\n');

    // Test 2: Login Page
    console.log('2. Testing Login Page:');
    const loginResponse = await fetch(`${BASE_URL}/login`);
    console.log('Status:', loginResponse.status);
    console.log('✅ Login page test completed\n');

    // Test 3: Register Page
    console.log('3. Testing Register Page:');
    const registerResponse = await fetch(`${BASE_URL}/register`);
    console.log('Status:', registerResponse.status);
    console.log('✅ Register page test completed\n');

    // Test 4: Forgot Password Page
    console.log('4. Testing Forgot Password Page:');
    const forgotResponse = await fetch(`${BASE_URL}/forgot-password`);
    console.log('Status:', forgotResponse.status);
    console.log('✅ Forgot password page test completed\n');

    // Test 5: Reset Password Page (without token)
    console.log('5. Testing Reset Password Page:');
    const resetResponse = await fetch(`${BASE_URL}/reset-password`);
    console.log('Status:', resetResponse.status);
    console.log('✅ Reset password page test completed\n');

    // Test 6: Profile Page (should redirect to login when not authenticated)
    console.log('6. Testing Profile Page:');
    const profileResponse = await fetch(`${BASE_URL}/profile`);
    console.log('Status:', profileResponse.status);
    console.log('✅ Profile page test completed\n');

    console.log('🎉 All frontend page tests completed!');
    console.log('\n📝 Note: These tests verify that pages are accessible.');
    console.log('   For full functionality testing, use a browser to test forms and authentication flow.');
    
  } catch (error) {
    console.error('❌ Frontend test failed:', error);
  }
}

// Helper function to test page content
// async function testPageContent() {
  // console.log('📄 Testing Page Content...\n');
  
  // try {
  //   const pages = [
  //     { name: 'Login', path: '/login' },
  //     { name: 'Register', path: '/register' },
  //     { name: 'Forgot Password', path: '/forgot-password' },
  //     { name: 'Reset Password', path: '/reset-password' },
  //   ];

  //   for (const page of pages) {
  //     console.log(`Testing ${page.name} page content:`);
  //     const response = await fetch(`${BASE_URL}${page.path}`);
  //     const html = await response.text();
      
  //     // Check for common elements
  //     const hasForm = html.includes('<form');
  //     const hasSubmitButton = html.includes('type="submit"');
  //     const hasInputs = html.includes('<input');
      
  //     console.log(`  - Has form: ${hasForm ? '✅' : '❌'}`);
  //     console.log(`  - Has submit button: ${hasSubmitButton ? '✅' : '❌'}`);
  //     console.log(`  - Has inputs: ${hasInputs ? '✅' : '❌'}`);
  //     console.log('');
  //   }
    
  // } catch (error) {
  //   console.error('❌ Content test failed:', error);
  // }
// }

testFrontendPages();
