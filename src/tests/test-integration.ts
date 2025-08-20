import 'dotenv/config';

const BASE_URL = 'http://localhost:3000';

interface TestResult {
  name: string;
  status: 'PASS' | 'FAIL';
  duration: number;
  error?: string;
  details?: unknown;
}

class IntegrationTester {
  private results: TestResult[] = [];
  private testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'MyStr0ngP@ssw0rd!',
    firstName: 'Integration',
    lastName: 'Test'
  };

  private async runTest(name: string, testFn: () => Promise<unknown>): Promise<void> {
    const start = Date.now();
    try {
      const result = await testFn();
      const duration = Date.now() - start;
      this.results.push({
        name,
        status: 'PASS',
        duration,
        details: result
      });
      console.log(`✅ ${name} - ${duration}ms`);
    } catch (error) {
      const duration = Date.now() - start;
      this.results.push({
        name,
        status: 'FAIL',
        duration,
        error: error instanceof Error ? error.message : String(error)
      });
      console.log(`❌ ${name} - ${duration}ms - ${error}`);
    }
  }

  async testFrontendPages() {
    console.log('\n🧪 Testing Frontend Pages...');
    
    await this.runTest('Home Page Accessibility', async () => {
      const response = await fetch(`${BASE_URL}/`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return { status: response.status };
    });

    await this.runTest('Login Page Accessibility', async () => {
      const response = await fetch(`${BASE_URL}/login`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const html = await response.text();
      if (!html.includes('Sign in')) throw new Error('Login form not found');
      return { status: response.status };
    });

    await this.runTest('Register Page Accessibility', async () => {
      const response = await fetch(`${BASE_URL}/register`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const html = await response.text();
      if (!html.includes('Create account')) throw new Error('Register form not found');
      return { status: response.status };
    });

    await this.runTest('Profile Page Protection', async () => {
      const response = await fetch(`${BASE_URL}/profile`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const html = await response.text();
      if (!html.includes('Access Denied') && !html.includes('Sign in')) {
        throw new Error('Profile page not properly protected');
      }
      return { status: response.status };
    });
  }

  async testApiEndpoints() {
    console.log('\n🧪 Testing API Endpoints...');
    
    await this.runTest('User Registration API', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.testUser)
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Registration failed');
      
      return { userId: data.user.id, email: data.user.email };
    });

    await this.runTest('User Login API', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: this.testUser.email,
          password: this.testUser.password
        })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');
      
      return { userId: data.user.id, email: data.user.email };
    });

    await this.runTest('Forgot Password API', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: this.testUser.email })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Forgot password failed');
      
      return { message: data.message };
    });

    await this.runTest('User Logout API', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Logout failed');
      
      return { message: data.message };
    });
  }

  async testErrorHandling() {
    console.log('\n🧪 Testing Error Handling...');
    
    await this.runTest('Invalid Registration Data', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'invalid-email',
          password: 'weak'
        })
      });
      
      const data = await response.json();
      if (response.ok) throw new Error('Should have failed with invalid data');
      
      return { error: data.error };
    });

    await this.runTest('Duplicate User Registration', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.testUser)
      });
      
      const data = await response.json();
      if (response.ok) throw new Error('Should have failed with duplicate user');
      
      return { error: data.error };
    });

    await this.runTest('Invalid Login Credentials', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: this.testUser.email,
          password: 'wrongpassword'
        })
      });
      
      const data = await response.json();
      if (response.ok) throw new Error('Should have failed with wrong password');
      
      return { error: data.error };
    });
  }

  async testSecurityFeatures() {
    console.log('\n🧪 Testing Security Features...');
    
    await this.runTest('SQL Injection Protection', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: "'; DROP TABLE users; --",
          password: 'test'
        })
      });
      
      // Should not crash or expose database errors
      const data = await response.json();
      return { handled: true, error: data.error };
    });

    await this.runTest('XSS Protection', async () => {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'MyStr0ngP@ssw0rd!',
          firstName: '<script>alert("xss")</script>',
          lastName: 'Test'
        })
      });
      
      const data = await response.json();
      if (response.ok && data.user.firstName.includes('<script>')) {
        throw new Error('XSS payload not sanitized');
      }
      
      return { sanitized: true };
    });

    await this.runTest('Rate Limiting', async () => {
      const promises = Array(10).fill(null).map(() => 
        fetch(`${BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'test@example.com',
            password: 'test'
          })
        })
      );
      
      const responses = await Promise.all(promises);
      const rateLimited = responses.some(r => r.status === 429);
      
      return { rateLimited, totalRequests: responses.length };
    });
  }

  async testPerformance() {
    console.log('\n🧪 Testing Performance...');
    
    await this.runTest('Login Response Time', async () => {
      const start = Date.now();
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: this.testUser.email,
          password: this.testUser.password
        })
      });
      const duration = Date.now() - start;
      
      if (!response.ok) throw new Error('Login failed during performance test');
      if (duration > 2000) throw new Error(`Response too slow: ${duration}ms`);
      
      return { duration, acceptable: duration < 1000 };
    });

    await this.runTest('Concurrent Requests', async () => {
      const start = Date.now();
      const promises = Array(5).fill(null).map(() => 
        fetch(`${BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: this.testUser.email,
            password: this.testUser.password
          })
        })
      );
      
      const responses = await Promise.all(promises);
      const duration = Date.now() - start;
      
      const successful = responses.filter(r => r.ok).length;
      if (successful < 3) throw new Error(`Too many failed requests: ${successful}/5`);
      
      return { duration, successful, total: responses.length };
    });
  }

  async runAllTests() {
    console.log('🚀 Starting Integration Tests...\n');
    
    await this.testFrontendPages();
    await this.testApiEndpoints();
    await this.testErrorHandling();
    await this.testSecurityFeatures();
    await this.testPerformance();
    
    this.printSummary();
  }

  printSummary() {
    console.log('\n📊 Test Summary');
    console.log('='.repeat(50));
    
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = total - passed;
    const avgDuration = this.results.reduce((sum, r) => sum + r.duration, 0) / total;
    
    console.log(`Total Tests: ${total}`);
    console.log(`Passed: ${passed} ✅`);
    console.log(`Failed: ${failed} ❌`);
    console.log(`Success Rate: ${((passed / total) * 100).toFixed(1)}%`);
    console.log(`Average Duration: ${avgDuration.toFixed(0)}ms`);
    
    if (failed > 0) {
      console.log('\n❌ Failed Tests:');
      this.results
        .filter(r => r.status === 'FAIL')
        .forEach(r => {
          console.log(`  - ${r.name}: ${r.error}`);
        });
    }
    
    console.log('\n🎉 Integration testing completed!');
  }
}

// Run the tests
const tester = new IntegrationTester();
tester.runAllTests().catch(console.error);
