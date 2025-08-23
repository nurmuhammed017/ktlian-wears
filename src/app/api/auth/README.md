# Authentication API Documentation

This document describes the authentication API endpoints for the Ktlian Wears application.

## Base URL

```
http://localhost:3000/api/auth
```

## Endpoints

### 1. User Registration

**POST** `/register`

Register a new user account.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "MyStr0ngP@ssw0rd!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Validation failed
- `409` - User already exists

---

### 2. User Login

**POST** `/login`

Authenticate a user and create a session.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "MyStr0ngP@ssw0rd!"
}
```

**Response (200):**

```json
{
  "message": "Login successful",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Validation failed
- `401` - Invalid credentials

---

### 3. User Logout

**POST** `/logout`

Logout the current user and invalidate their session.

**Response (200):**

```json
{
  "message": "Logout successful"
}
```

---

### 4. Get User Profile

**GET** `/profile`

Get the current user's profile information.

**Headers:**

```
Cookie: auth-session=<session-token>
```

**Response (200):**

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

- `401` - Unauthorized

---

### 5. Update User Profile

**PUT** `/profile`

Update the current user's profile information.

**Headers:**

```
Cookie: auth-session=<session-token>
```

**Request Body:**

```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com"
}
```

**Response (200):**

```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": "uuid",
    "email": "jane@example.com",
    "firstName": "Jane",
    "lastName": "Smith",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Validation failed
- `401` - Unauthorized
- `409` - Email already exists

---

### 6. Forgot Password

**POST** `/forgot-password`

Request a password reset link.

**Request Body:**

```json
{
  "email": "user@example.com"
}
```

**Response (200):**

```json
{
  "message": "If an account with that email exists, a password reset link has been sent."
}
```

---

### 7. Reset Password

**POST** `/reset-password`

Reset password using a reset token.

**Request Body:**

```json
{
  "token": "reset-token",
  "password": "NewStr0ngP@ssw0rd!",
  "confirmPassword": "NewStr0ngP@ssw0rd!"
}
```

**Response (200):**

```json
{
  "message": "Password reset successfully"
}
```

**Error Responses:**

- `400` - Invalid token or validation failed
- `404` - User not found

---

## Authentication

Most endpoints require authentication via session cookies. The session cookie is automatically set when logging in or registering.

**Cookie Name:** `auth-session`

**Cookie Properties:**

- `httpOnly: true`
- `secure: true` (in production)
- `sameSite: 'lax'`
- `maxAge: 7 days`

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message",
  "details": ["Additional error details"]
}
```

## Testing

Use the provided test script to test all endpoints:

```bash
npm run api:test
```

## Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT tokens with expiration
- Session management with database storage
- Input validation with Zod schemas
- XSS protection with input sanitization
- CSRF protection with secure cookies
- Rate limiting (to be implemented)
