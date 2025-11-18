# NETRASYS Backend API

Complete REST API for the NETRASYS platform with authentication, blog management, analytics tracking, and more.

## Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.netrasys.ai/api/v1
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "phone": "+1234567890",
  "company": "Tech Corp"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

#### Verify Email
```http
GET /auth/verify-email/:token
```

#### Forgot Password
```http
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```http
POST /auth/reset-password/:token
Content-Type: application/json

{
  "password": "NewSecurePass123"
}
```

## Blog Posts

### Get All Blog Posts
```http
GET /blog?page=1&limit=10&category=AI&tag=machine-learning&search=automation
```

### Get Single Blog Post
```http
GET /blog/:slug
```

### Create Blog Post (Admin/Moderator only)
```http
POST /blog
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "The Future of AI",
  "slug": "future-of-ai",
  "excerpt": "Exploring the latest trends...",
  "content": "Full article content...",
  "category": "AI",
  "tags": ["machine-learning", "automation"],
  "featuredImage": "https://example.com/image.jpg",
  "published": true
}
```

### Update Blog Post (Admin/Moderator only)
```http
PUT /blog/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "published": true
}
```

### Delete Blog Post (Admin only)
```http
DELETE /blog/:id
Authorization: Bearer <token>
```

### Like Blog Post
```http
POST /blog/:id/like
```

## Projects

### Get All Projects
```http
GET /projects?page=1&limit=10&category=AI&status=completed
```

### Get Single Project
```http
GET /projects/:id
```

### Create Project (Admin only)
```http
POST /projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "AI Vision System",
  "description": "Advanced computer vision solution",
  "category": "Vision",
  "technologies": ["Python", "TensorFlow", "OpenCV"],
  "status": "completed",
  "imageUrl": "https://example.com/project.jpg"
}
```

### Update Project (Admin only)
```http
PUT /projects/:id
Authorization: Bearer <token>
```

### Delete Project (Admin only)
```http
DELETE /projects/:id
Authorization: Bearer <token>
```

## Contact

### Submit Contact Form
```http
POST /contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in your AI solutions",
  "company": "Tech Corp"
}
```

### Get All Contacts (Admin only)
```http
GET /contact
Authorization: Bearer <token>
```

### Delete Contact (Admin only)
```http
DELETE /contact/:id
Authorization: Bearer <token>
```

## Newsletter

### Subscribe to Newsletter
```http
POST /newsletter
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### Get All Subscribers (Admin only)
```http
GET /newsletter
Authorization: Bearer <token>
```

### Unsubscribe from Newsletter
```http
DELETE /newsletter/:id
Authorization: Bearer <token>
```

## Analytics

### Track Event
```http
POST /analytics
Content-Type: application/json

{
  "type": "pageview",
  "path": "/services",
  "sessionId": "unique-session-id",
  "metadata": {
    "source": "organic",
    "device": "desktop"
  }
}
```

### Get Analytics Summary (Admin only)
```http
GET /analytics/summary?startDate=2024-01-01&endDate=2024-12-31&type=pageview
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

## Rate Limiting

API is rate limited to 100 requests per 15 minutes per IP address.

## User Roles

- `user` - Regular user (can view public content)
- `moderator` - Can create and edit blog posts
- `admin` - Full access to all resources

## Environment Variables

Required environment variables for the backend:

```env
# Server
NODE_ENV=development
PORT=5000
API_VERSION=v1

# Database
MONGODB_URI=mongodb://localhost:27017/netrasys

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=7d

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=noreply@netrasys.ai
FROM_NAME=NETRASYS

# Frontend
FRONTEND_URL=http://localhost:8080

# CORS
CORS_ORIGIN=http://localhost:8080

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```
