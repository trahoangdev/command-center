# API Documentation

**Document:** API Documentation  
**Project:** CommandCenter  
**Version:** 1.0  
**Date:** February 2025

---

## Base URL

```
Development: http://localhost:3001/api
Production: https://api.yourdomain.com/api
```

---

## Authentication

All API endpoints (except auth endpoints) require authentication using JWT tokens.

### Include Token in Requests

```http
Authorization: Bearer <your_jwt_token>
```

### Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "timestamp": "2025-02-03T10:00:00Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": [ ... ]
  }
}
```

**HTTP Status Codes:**
| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

## 1. Authentication Endpoints

### 1.1 Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "your_password"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@example.com",
      "role": "admin"
    }
  },
  "message": "Login successful"
}
```

**Errors:**
- `INVALID_CREDENTIALS`: Email or password is incorrect

---

### 1.2 Register (Admin Only)

**Endpoint:** `POST /auth/register`

**Request Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "securepassword123",
  "role": "editor"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "username": "newuser",
    "email": "newuser@example.com",
    "role": "editor"
  },
  "message": "User created successfully"
}
```

---

### 1.3 Refresh Token

**Endpoint:** `POST /auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "new_access_token...",
    "refreshToken": "new_refresh_token..."
  }
}
```

---

### 1.4 Get Current User

**Endpoint:** `GET /auth/me`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

---

### 1.5 Logout

**Endpoint:** `POST /auth/logout`

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 2. User Management Endpoints

### 2.1 Get All Users

**Endpoint:** `GET /users`

**Query Parameters:**
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| page | number | Page number | 1 |
| limit | number | Items per page | 10 |
| search | string | Search by username/email | |
| role | string | Filter by role | |
| is_active | boolean | Filter by active status | |

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": 1,
        "username": "admin",
        "email": "admin@example.com",
        "role": "admin",
        "isActive": true,
        "createdAt": "2025-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

---

### 2.2 Get User by ID

**Endpoint:** `GET /users/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin",
    "isActive": true,
    "createdAt": "2025-01-01T00:00:00Z",
    "stats": {
      "totalContent": 15,
      "lastActivity": "2025-02-03T09:00:00Z"
    }
  }
}
```

---

### 2.3 Create User (Admin Only)

**Endpoint:** `POST /users`

**Request Body:**
```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "securepassword123",
  "role": "editor"
}
```

**Validation Rules:**
- username: 3-50 characters, unique
- email: valid email format, unique
- password: minimum 8 characters
- role: must be 'admin', 'editor', or 'viewer'

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "username": "newuser",
    "email": "newuser@example.com",
    "role": "editor",
    "createdAt": "2025-02-03T10:00:00Z"
  },
  "message": "User created successfully"
}
```

---

### 2.4 Update User (Admin Only)

**Endpoint:** `PUT /users/:id`

**Request Body:**
```json
{
  "username": "updateduser",
  "email": "updated@example.com",
  "role": "admin",
  "isActive": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "username": "updateduser",
    "email": "updated@example.com",
    "role": "admin",
    "isActive": false,
    "updatedAt": "2025-02-03T10:30:00Z"
  },
  "message": "User updated successfully"
}
```

---

### 2.5 Delete User (Admin Only)

**Endpoint:** `DELETE /users/:id`

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 2.6 Change Password

**Endpoint:** `PUT /users/:id/password`

**Request Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

## 3. Content Management Endpoints

### 3.1 Get All Content

**Endpoint:** `GET /content`

**Query Parameters:**
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| page | number | Page number | 1 |
| limit | number | Items per page | 10 |
| status | string | Filter by status | |
| category | string | Filter by category | |
| author | number | Filter by author ID | |
| search | string | Search in title | |
| sortBy | string | Sort field | createdAt |
| sortOrder | string | asc or desc | desc |

**Response:**
```json
{
  "success": true,
  "data": {
    "contents": [
      {
        "id": 1,
        "title": "Welcome Post",
        "status": "published",
        "category": "General",
        "tags": ["welcome", "intro"],
        "author": {
          "id": 1,
          "username": "admin"
        },
        "createdAt": "2025-02-01T00:00:00Z",
        "updatedAt": "2025-02-02T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

---

### 3.2 Get Content by ID

**Endpoint:** `GET /content/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Welcome Post",
    "body": "<h1>Welcome!</h1><p>...</p>",
    "status": "published",
    "category": "General",
    "tags": ["welcome", "intro"],
    "author": {
      "id": 1,
      "username": "admin"
    },
    "media": [
      {
        "id": 1,
        "filename": "hero.jpg",
        "url": "/uploads/hero.jpg"
      }
    ],
    "createdAt": "2025-02-01T00:00:00Z",
    "updatedAt": "2025-02-02T00:00:00Z"
  }
}
```

---

### 3.3 Create Content

**Endpoint:** `POST /content`

**Request Body:**
```json
{
  "title": "New Article",
  "body": "<p>This is the article content...</p>",
  "status": "draft",
  "category": "Technology",
  "tags": ["tech", "article"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "title": "New Article",
    "status": "draft",
    "createdAt": "2025-02-03T10:00:00Z"
  },
  "message": "Content created successfully"
}
```

---

### 3.4 Update Content

**Endpoint:** `PUT /content/:id`

**Request Body:**
```json
{
  "title": "Updated Article Title",
  "body": "<p>Updated content...</p>",
  "status": "published",
  "tags": ["tech", "updated"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "title": "Updated Article Title",
    "status": "published",
    "updatedAt": "2025-02-03T11:00:00Z"
  },
  "message": "Content updated successfully"
}
```

---

### 3.5 Delete Content

**Endpoint:** `DELETE /content/:id`

**Response:**
```json
{
  "success": true,
  "message": "Content deleted successfully"
}
```

---

### 3.6 Publish Content

**Endpoint:** `POST /content/:id/publish`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "status": "published",
    "publishedAt": "2025-02-03T11:00:00Z"
  },
  "message": "Content published successfully"
}
```

---

### 3.7 Archive Content

**Endpoint:** `POST /content/:id/archive`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 51,
    "status": "archived"
  },
  "message": "Content archived successfully"
}
```

---

## 4. Media Endpoints

### 4.1 Upload Media

**Endpoint:** `POST /media/upload`

**Content-Type:** `multipart/form-data`

**Form Data:**
| Field | Type | Description |
|-------|------|-------------|
| file | File | The file to upload |
| contentId | number | (Optional) Associated content ID |

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "filename": "image.jpg",
    "url": "/uploads/image-123.jpg",
    "mimeType": "image/jpeg",
    "fileSize": 1048576
  },
  "message": "File uploaded successfully"
}
```

**Errors:**
- `FILE_TOO_LARGE`: File exceeds 10MB limit
- `INVALID_FILE_TYPE`: File type not allowed

---

### 4.2 Get Media

**Endpoint:** `GET /media`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number |
| limit | number | Items per page |
| contentId | number | Filter by content |
| type | string | Filter by MIME type |

**Response:**
```json
{
  "success": true,
  "data": {
    "media": [
      {
        "id": 1,
        "filename": "image.jpg",
        "url": "/uploads/image-123.jpg",
        "mimeType": "image/jpeg",
        "fileSize": 1048576,
        "contentId": 51,
        "createdAt": "2025-02-03T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100
    }
  }
}
```

---

### 4.3 Delete Media

**Endpoint:** `DELETE /media/:id`

**Response:**
```json
{
  "success": true,
  "message": "Media deleted successfully"
}
```

---

## 5. Analytics Endpoints

### 5.1 Dashboard Stats

**Endpoint:** `GET /analytics/dashboard`

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalUsers": 150,
      "totalContent": 500,
      "publishedContent": 350,
      "draftContent": 100,
      "archivedContent": 50,
      "totalMedia": 1200
    },
    "userGrowth": [
      { "date": "2025-01-01", "count": 100 },
      { "date": "2025-02-01", "count": 150 }
    ],
    "contentByCategory": [
      { "category": "Technology", "count": 150 },
      { "category": "General", "count": 100 }
    ],
    "topContent": [
      {
        "id": 1,
        "title": "Popular Post",
        "views": 5000
      }
    ]
  }
}
```

---

### 5.2 User Activity Stats

**Endpoint:** `GET /analytics/users`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| startDate | date | Start date (YYYY-MM-DD) |
| endDate | date | End date (YYYY-MM-DD) |
| groupBy | string | day, week, month |

**Response:**
```json
{
  "success": true,
  "data": {
    "registrations": [
      { "date": "2025-01-01", "count": 5 },
      { "date": "2025-01-02", "count": 8 }
    ],
    "activeUsers": 120,
    "loginActivity": [
      { "date": "2025-02-03", "count": 45 }
    ]
  }
}
```

---

### 5.3 Content Analytics

**Endpoint:** `GET /analytics/content`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalViews": 50000,
    "viewsTrend": [
      { "date": "2025-02-01", "views": 1500 },
      { "date": "2025-02-02", "views": 1800 }
    ],
    "contentPerformance": [
      {
        "id": 1,
        "title": "Top Article",
        "views": 5000,
        "engagement": 0.15
      }
    ]
  }
}
```

---

## 6. Activity Log Endpoints

### 6.1 Get Activity Logs

**Endpoint:** `GET /logs`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number |
| limit | number | Items per page |
| userId | number | Filter by user |
| action | string | Filter by action |
| startDate | date | Start date |
| endDate | date | End date |

**Response:**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": 1,
        "user": {
          "id": 1,
          "username": "admin"
        },
        "action": "login",
        "details": { "method": "password" },
        "ipAddress": "192.168.1.100",
        "createdAt": "2025-02-03T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 1000
    }
  }
}
```

**Action Types:**
- `login`
- `logout`
- `create_user`
- `update_user`
- `delete_user`
- `create_content`
- `update_content`
- `delete_content`
- `publish_content`
- `archive_content`
- `upload_media`
- `delete_media`

---

## 7. Settings Endpoints

### 7.1 Get All Settings

**Endpoint:** `GET /settings`

**Response:**
```json
{
  "success": true,
  "data": {
    "siteName": "Admin Dashboard",
    "siteLogo": "/uploads/logo.png",
    "contactEmail": "admin@example.com",
    "timezone": "Asia/Ho_Chi_Minh",
    "maintenanceMode": false
  }
}
```

---

### 7.2 Update Settings (Admin Only)

**Endpoint:** `PUT /settings`

**Request Body:**
```json
{
  "siteName": "New Admin Dashboard",
  "contactEmail": "newemail@example.com",
  "timezone": "UTC",
  "maintenanceMode": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Settings updated successfully"
}
```

---

## 8. Error Codes Reference

| Code | HTTP Status | Description |
|------|-------------|-------------|
| VALIDATION_ERROR | 400 | Invalid input data |
| INVALID_CREDENTIALS | 401 | Wrong email/password |
| INVALID_TOKEN | 401 | Expired or invalid JWT |
| TOKEN_REQUIRED | 401 | No token provided |
| ACCESS_DENIED | 403 | Insufficient permissions |
| NOT_FOUND | 404 | Resource not found |
| USER_EXISTS | 409 | Email/username already exists |
| FILE_TOO_LARGE | 413 | File exceeds size limit |
| INVALID_FILE_TYPE | 415 | Unsupported file type |
| TOO_MANY_REQUESTS | 429 | Rate limit exceeded |
| INTERNAL_ERROR | 500 | Server error |

---

## 9. Rate Limiting

- **Limit:** 100 requests per minute
- **Reset:** Every 60 seconds
- **Headers:** Rate limit info included in response headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1641234567
```

---

**Document Owner:** API Developer  
**Last Updated:** February 2025
