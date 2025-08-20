import 'dotenv/config';
import { db } from './index';

async function testConnection() {
  console.log('🔍 Testing database connection...');
  console.log('🔗 Database URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
  
  try {
    // Test the connection with a simple query
    await db.execute('SELECT NOW() as current_time');
    console.log('✅ Database connection successful!');
    
    // Test if users table exists
    await db.execute('SELECT COUNT(*) FROM users');
    console.log('✅ Users table exists and is accessible');
    
    // Test if sessions table exists
    await db.execute('SELECT COUNT(*) FROM sessions');
    console.log('✅ Sessions table exists and is accessible');
    
    console.log('🎉 Database setup is complete and ready for authentication!');
    
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

testConnection();
