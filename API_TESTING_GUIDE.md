# Golpocchole Codeforces API Testing Guide - Postman

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### 1. User Registration
**Method:** `POST`
**URL:** `http://localhost:5000/api/auth/register`
**Headers:**
```json
{
  "Content-Type": "application/json"
}
```
**Body (JSON):**
```json
{
  "username": "testuser123",
  "email": "test@example.com",
  "password": "TestPass123",
  "fullName": "Test User",
  "level": "newbie",
  "institution": "Test University",
  "bio": "I am learning competitive programming"
}
```

**Expected Response (201):**
```json
{
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Test User",
      "level": "newbie",
      "institution": "Test University",
      "bio": "I am learning competitive programming",
      "problemsSolved": 0,
      "rating": 0,
      "isVerified": false,
      "joinDate": "2025-09-02T...",
      "lastLoginDate": "2025-09-02T..."
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": "7d"
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 2. User Login
**Method:** `POST`
**URL:** `http://localhost:5000/api/auth/login`
**Headers:**
```json
{
  "Content-Type": "application/json"
}
```
**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "TestPass123"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Test User",
      "level": "newbie",
      "institution": "Test University",
      "bio": "I am learning competitive programming",
      "problemsSolved": 0,
      "rating": 0,
      "isVerified": false,
      "joinDate": "2025-09-02T...",
      "lastLoginDate": "2025-09-02T..."
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": "7d"
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 3. Get User Profile
**Method:** `GET`
**URL:** `http://localhost:5000/api/auth/profile`
**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_ACCESS_TOKEN_HERE"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Profile retrieved successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Test User",
      "level": "newbie",
      "institution": "Test University",
      "bio": "I am learning competitive programming",
      "problemsSolved": 0,
      "rating": 0,
      "isVerified": false,
      "joinDate": "2025-09-02T...",
      "lastLoginDate": "2025-09-02T..."
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 4. Update User Profile
**Method:** `PUT`
**URL:** `http://localhost:5000/api/auth/profile`
**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_ACCESS_TOKEN_HERE"
}
```
**Body (JSON):**
```json
{
  "fullName": "Updated Test User",
  "level": "pupil",
  "institution": "Updated University",
  "bio": "Updated bio - I am now improving in competitive programming"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Updated Test User",
      "level": "pupil",
      "institution": "Updated University",
      "bio": "Updated bio - I am now improving in competitive programming",
      "problemsSolved": 0,
      "rating": 0,
      "isVerified": false,
      "joinDate": "2025-09-02T...",
      "lastLoginDate": "2025-09-02T..."
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 5. Change Password
**Method:** `PUT`
**URL:** `http://localhost:5000/api/auth/change-password`
**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_ACCESS_TOKEN_HERE"
}
```
**Body (JSON):**
```json
{
  "currentPassword": "TestPass123",
  "newPassword": "NewTestPass123",
  "confirmPassword": "NewTestPass123"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Password changed successfully",
  "data": {
    "message": "Password changed successfully"
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 6. Refresh Token
**Method:** `POST`
**URL:** `http://localhost:5000/api/auth/refresh`
**Headers:**
```json
{
  "Content-Type": "application/json"
}
```
**Body (JSON):**
```json
{
  "refreshToken": "YOUR_REFRESH_TOKEN_HERE"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Token refreshed successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Test User",
      "level": "newbie"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": "7d"
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 7. Logout
**Method:** `POST`
**URL:** `http://localhost:5000/api/auth/logout`
**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_ACCESS_TOKEN_HERE"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Logged out successfully",
  "data": null,
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

### 8. Verify Account
**Method:** `POST`
**URL:** `http://localhost:5000/api/auth/verify`
**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_ACCESS_TOKEN_HERE"
}
```

**Expected Response (200):**
```json
{
  "statusCode": 200,
  "message": "Account verified successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "testuser123",
      "email": "test@example.com",
      "fullName": "Test User",
      "level": "newbie",
      "isVerified": true
    }
  },
  "success": true,
  "timestamp": "2025-09-02T..."
}
```

## Error Responses

### Validation Error (400)
```json
{
  "statusCode": 400,
  "message": "Validation Error",
  "data": {
    "errors": [
      {
        "type": "field",
        "value": "invalid-email",
        "msg": "Please enter a valid email address",
        "path": "email",
        "location": "body"
      }
    ]
  },
  "success": false,
  "timestamp": "2025-09-02T..."
}
```

### Unauthorized (401)
```json
{
  "statusCode": 401,
  "message": "Unauthorized access",
  "data": null,
  "success": false,
  "timestamp": "2025-09-02T..."
}
```

### User Already Exists (409)
```json
{
  "statusCode": 409,
  "message": "Email already registered",
  "data": null,
  "success": false,
  "timestamp": "2025-09-02T..."
}
```

### Server Error (500)
```json
{
  "statusCode": 500,
  "message": "Internal Server Error",
  "data": null,
  "success": false,
  "timestamp": "2025-09-02T..."
}
```

## Testing Flow

1. **Start with Registration**: Create a new user account
2. **Login**: Use the credentials to get tokens
3. **Copy Access Token**: From login response, copy the accessToken
4. **Test Protected Routes**: Use the token in Authorization header for profile routes
5. **Test Token Refresh**: Use refreshToken to get new access token
6. **Test Profile Update**: Update user information
7. **Test Password Change**: Change user password
8. **Test Logout**: End the session

## Postman Environment Variables

Create these environment variables in Postman:
- `baseUrl`: `http://localhost:5000/api`
- `accessToken`: Copy from login/register response
- `refreshToken`: Copy from login/register response

Then use `{{baseUrl}}` and `{{accessToken}}` in your requests.

## Frontend URLs

- **Home Page**: http://localhost:3000
- **Login Page**: http://localhost:3000/auth/login
- **Signup Page**: http://localhost:3000/auth/signup
- **Dashboard**: http://localhost:3000/dashboard (requires authentication)
