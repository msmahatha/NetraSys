# Backend Development Scripts

## Quick Start

1. **Install MongoDB locally:**
   ```bash
   # macOS (using Homebrew)
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community
   
   # Or use Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

2. **Start the backend server:**
   ```bash
   cd server
   bun install  # if not already done
   bun run dev
   ```

3. **Verify it's running:**
   ```bash
   curl http://localhost:5000/api/v1/health
   ```

## Development Workflow

### Terminal 1: Frontend (already running)
```bash
cd /Users/madhusudanmahatha/netrasys-nexus
bun run dev
```

### Terminal 2: Backend
```bash
cd /Users/madhusudanmahatha/netrasys-nexus/server
bun run dev
```

### Terminal 3: MongoDB (if not running as service)
```bash
mongod
```

## Testing the API

### Health Check
```bash
curl http://localhost:5000/api/v1/health
```

### Test Contact Form
```bash
curl -X POST http://localhost:5000/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

### Get All Contacts
```bash
curl http://localhost:5000/api/v1/contact
```

### Subscribe to Newsletter
```bash
curl -X POST http://localhost:5000/api/v1/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "subscriber@example.com"}'
```

## Useful Commands

### View logs
```bash
tail -f server/logs/all.log
tail -f server/logs/error.log
```

### MongoDB Commands
```bash
# Connect to MongoDB
mongosh

# Show databases
show dbs

# Use netrasys database
use netrasys

# Show collections
show collections

# Query contacts
db.contacts.find().pretty()

# Query projects
db.projects.find().pretty()

# Query newsletter subscribers
db.newsletters.find().pretty()
```

## Environment Setup

The `.env` file is already created with default values. To enable email functionality:

1. **For Gmail:**
   - Enable 2FA on your Google account
   - Generate an App Password: https://myaccount.google.com/apppasswords
   - Update `.env`:
     ```
     SMTP_USER=your-email@gmail.com
     SMTP_PASSWORD=your-16-character-app-password
     ```

2. **For SendGrid:**
   - Create account at https://sendgrid.com
   - Generate API key
   - Update `.env`:
     ```
     SMTP_HOST=smtp.sendgrid.net
     SMTP_PORT=587
     SMTP_USER=apikey
     SMTP_PASSWORD=your-sendgrid-api-key
     ```

## Production Deployment

### Build
```bash
cd server
bun run build
```

### Start Production Server
```bash
bun start
```

### Environment Variables for Production
Make sure to set these in your hosting platform:
- `NODE_ENV=production`
- `MONGODB_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (strong random string)
- `CORS_ORIGIN` (your frontend URL)
- Email credentials

## Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
brew services list | grep mongodb
# or
docker ps | grep mongo

# Restart MongoDB
brew services restart mongodb-community
# or
docker restart mongodb
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
kill -9 $(lsof -ti:5000)
```

### Clear all data (development only)
```bash
mongosh netrasys --eval "db.dropDatabase()"
```
