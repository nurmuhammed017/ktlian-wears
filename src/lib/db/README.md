# Database Setup Guide

This directory contains the database configuration for the Ktlian Wears authentication system using Neon.com and Drizzle ORM.

## Setup Instructions

### 1. Create Neon Database

1. Go to [neon.com](https://neon.com) and create an account
2. Create a new project
3. Copy the connection string from your project dashboard

### 2. Environment Variables

Create a `.env.local` file in the root directory with:

```env
DATABASE_URL="your-neon-connection-string-here"
```

### 3. Initialize Database

Run the following command to create the database tables:

```bash
npm run db:setup
```

## Database Schema

### Users Table

- `id`: UUID (Primary Key)
- `email`: VARCHAR(255) - Unique email address
- `password`: VARCHAR(255) - Hashed password
- `firstName`: VARCHAR(100) - Optional first name
- `lastName`: VARCHAR(100) - Optional last name
- `createdAt`: TIMESTAMP - Account creation date
- `updatedAt`: TIMESTAMP - Last update date

### Sessions Table

- `id`: UUID (Primary Key)
- `userId`: UUID - Foreign key to users table
- `token`: VARCHAR(500) - Unique session token
- `expiresAt`: TIMESTAMP - Session expiration date
- `createdAt`: TIMESTAMP - Session creation date

## Available Scripts

- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run db:setup` - Initialize database tables

## Database Queries

The `queries.ts` file contains all database operations:

### User Operations

- `createUser()` - Create new user
- `getUserById()` - Get user by ID
- `getUserByEmail()` - Get user by email
- `updateUser()` - Update user information
- `deleteUser()` - Delete user account

### Session Operations

- `createSession()` - Create new session
- `getSessionByToken()` - Get session by token
- `getSessionWithUser()` - Get session with user data
- `deleteSession()` - Delete specific session
- `deleteExpiredSessions()` - Clean up expired sessions
- `deleteUserSessions()` - Delete all user sessions

## Usage Example

```typescript
import { createUser, getUserByEmail } from "@/lib/db/queries";

// Create a new user
const user = await createUser({
  email: "user@example.com",
  password: "hashedPassword",
  firstName: "John",
  lastName: "Doe",
});

// Get user by email
const existingUser = await getUserByEmail("user@example.com");
```
