# NETRASYS Backend API

A robust RESTful API built with Node.js, Express, TypeScript, and MongoDB for the NETRASYS Nexus platform.

## Features

- 🚀 **Express.js** - Fast, unopinionated web framework
- 🔷 **TypeScript** - Type-safe code
- 🗄️ **MongoDB** - NoSQL database with Mongoose ODM
- 🔒 **Security** - Helmet, CORS, Rate Limiting
- 🔐 **Authentication** - JWT-based auth with bcrypt
- 👤 **User Management** - Registration, login, email verification, password reset
- 📝 **Blog System** - Complete blog post management
- 📊 **Analytics** - Event tracking and analytics
- 📧 **Email** - Nodemailer integration with templates
- 📝 **Logging** - Winston logger
- ✅ **Validation** - Request validation with express-validator
- 🎯 **Error Handling** - Centralized error handling
- 🚦 **Role-Based Access** - User, Moderator, Admin roles

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn or bun

## Installation

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` with your configuration:
   - MongoDB connection string
   - JWT secret
   - Email credentials (Gmail, SendGrid, etc.)
   - CORS origin

## Running the Server

### Development Mode
```bash
npm run dev
# or
bun run dev
```

### Production Mode
```bash
npm run build
npm start
# or
bun run build
bun start
```

## API Endpoints

### Base URL
```
http://localhost:5000/api/v1
```

### Health Check
```http
GET /api/v1/health
```

### Authentication Endpoints
```http
POST   /api/v1/auth/register            # Register new user
POST   /api/v1/auth/login               # Login user
GET    /api/v1/auth/me                  # Get current user (protected)
GET    /api/v1/auth/verify-email/:token # Verify email
POST   /api/v1/auth/forgot-password     # Request password reset
POST   /api/v1/auth/reset-password/:token # Reset password
```

### Blog Endpoints
```http
GET    /api/v1/blog                     # Get all blog posts
GET    /api/v1/blog/:slug               # Get single blog post
POST   /api/v1/blog                     # Create blog post (admin/moderator)
PUT    /api/v1/blog/:id                 # Update blog post (admin/moderator)
DELETE /api/v1/blog/:id                 # Delete blog post (admin)
POST   /api/v1/blog/:id/like            # Like blog post
```

### Contact Endpoints
```http
POST   /api/v1/contact                  # Submit contact form
GET    /api/v1/contact                  # Get all contacts (admin)
GET    /api/v1/contact/:id              # Get contact by ID
PATCH  /api/v1/contact/:id/status       # Update contact status
DELETE /api/v1/contact/:id              # Delete contact
```

### Project Endpoints
```http
GET    /api/v1/projects                 # Get all projects
GET    /api/v1/projects/:id             # Get project by ID
POST   /api/v1/projects                 # Create project (admin)
PUT    /api/v1/projects/:id             # Update project (admin)
DELETE /api/v1/projects/:id             # Delete project (admin)
```

### Newsletter Endpoints
```http
POST   /api/v1/newsletter               # Subscribe to newsletter
GET    /api/v1/newsletter               # Get subscribers (admin)
DELETE /api/v1/newsletter/:id           # Unsubscribe
```

### Analytics Endpoints
```http
POST   /api/v1/analytics                # Track analytics event
GET    /api/v1/analytics/summary        # Get analytics summary (admin)
```

## Example Requests

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "company": "Tech Corp",
    "message": "I am interested in your AI solutions"
  }'
```

### Get Projects
```bash
curl http://localhost:5000/api/v1/projects?category=AI/ML&featured=true
```

### Subscribe to Newsletter
```bash
curl -X POST http://localhost:5000/api/v1/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com"
  }'
```

## Project Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   │   ├── index.ts
│   │   └── database.ts
│   ├── controllers/     # Request handlers
│   │   ├── authController.ts
│   │   ├── blogController.ts
│   │   ├── contactController.ts
│   │   ├── projectController.ts
│   │   ├── newsletterController.ts
│   │   └── analyticsController.ts
│   ├── models/          # Database models
│   │   ├── User.ts
│   │   ├── BlogPost.ts
│   │   ├── Contact.ts
│   │   ├── Project.ts
│   │   ├── Newsletter.ts
│   │   └── Analytics.ts
│   ├── routes/          # API routes
│   │   ├── index.ts
│   │   ├── auth.ts
│   │   ├── blog.ts
│   │   ├── contact.ts
│   │   ├── project.ts
│   │   ├── newsletter.ts
│   │   └── analytics.ts
│   ├── services/        # Business logic
│   │   └── emailService.ts
│   ├── middleware/      # Custom middleware
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   └── errorHandler.ts
│   ├── utils/           # Utility functions
│   │   └── logger.ts
│   └── index.ts         # Entry point
├── logs/                # Log files
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── README.md
└── API_DOCUMENTATION.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/netrasys |
| `JWT_SECRET` | JWT secret key | - |
| `SMTP_HOST` | Email SMTP host | smtp.gmail.com |
| `SMTP_PORT` | Email SMTP port | 587 |
| `SMTP_USER` | Email username | - |
| `SMTP_PASSWORD` | Email password | - |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:8080 |

## Email Configuration

### Gmail Setup
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `SMTP_PASSWORD`

### SendGrid Setup
1. Create SendGrid account
2. Generate API key
3. Use SendGrid SMTP credentials

## Database Setup

### Local MongoDB
```bash
# Start MongoDB
mongod

# Or with Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### MongoDB Atlas
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster
3. Get connection string
4. Add to `.env`

## Security Best Practices

- Change default `JWT_SECRET`
- Use strong passwords
- Enable rate limiting
- Keep dependencies updated
- Use HTTPS in production
- Validate all inputs
- Sanitize user data

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint for linting
- Consistent error handling
- Type-safe models and controllers

### Adding New Endpoints
1. Create model in `src/models/`
2. Create controller in `src/controllers/`
3. Create routes in `src/routes/`
4. Add to main router in `src/routes/index.ts`

## Deployment

### Recommended Platforms
- **Railway** - Easy deployment
- **Heroku** - Classic PaaS
- **Vercel** - Serverless functions
- **DigitalOcean** - VPS
- **AWS** - EC2 or Lambda

### Build Command
```bash
npm run build
```

### Start Command
```bash
npm start
```

## License

MIT
