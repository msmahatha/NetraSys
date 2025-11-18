# 🚀 NETRASYS NEXUS - Quick Reference

## Start Application

### Easy Way (Recommended)
```bash
./start.sh
```

### Manual Way
```bash
# Terminal 1: Frontend
bun run dev

# Terminal 2: Backend
cd server && bun run dev

# Terminal 3: MongoDB (if not running as service)
mongod
```

## URLs

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:5000/api/v1
- **Health Check**: http://localhost:5000/api/v1/health

## Common Commands

### Development
```bash
npm run dev              # Frontend only
npm run dev:server       # Backend only
npm run dev:all          # Both together
```

### Build
```bash
npm run build            # Frontend
npm run build:server     # Backend
```

### Database
```bash
# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community

# Connect to MongoDB
mongosh

# View database
use netrasys
db.contacts.find()
db.projects.find()
db.newsletters.find()
```

## API Testing

### Contact Form
```bash
curl -X POST http://localhost:5000/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","message":"Hello"}'
```

### Newsletter Subscribe
```bash
curl -X POST http://localhost:5000/api/v1/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com"}'
```

### Get Projects
```bash
curl http://localhost:5000/api/v1/projects
```

## Environment Setup

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/netrasys
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
CORS_ORIGIN=http://localhost:8080
```

### Frontend (.env.local) - Optional
```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Troubleshooting

### Port in Use
```bash
# Kill process on port 5000
kill -9 $(lsof -ti:5000)

# Kill process on port 8080
kill -9 $(lsof -ti:8080)
```

### MongoDB Issues
```bash
# Check if running
brew services list | grep mongodb

# Restart
brew services restart mongodb-community

# View logs
tail -f /usr/local/var/log/mongodb/mongo.log
```

### Reset Database
```bash
mongosh netrasys --eval "db.dropDatabase()"
```

## Project Structure

```
netrasys-nexus/
├── src/                 # Frontend React app
│   ├── components/      # UI components
│   ├── pages/          # Page components
│   └── lib/            # Utilities & API
├── server/             # Backend Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── .env
└── start.sh            # Startup script
```

## Key Features

✅ Contact form with email notifications
✅ Project showcase (CRUD API)
✅ Newsletter subscription
✅ MongoDB database
✅ TypeScript frontend & backend
✅ Rate limiting & security
✅ Error handling & logging
✅ Responsive design
✅ SEO optimized

## Support

- Documentation: See README.md
- Backend Guide: See BACKEND_GUIDE.md
- Issues: Report on GitHub

## Quick Tips

- Use `./start.sh` for easy startup
- MongoDB must be running before backend
- Check logs in `server/logs/` folder
- Use Postman/Insomnia for API testing
- Backend port: 5000, Frontend port: 8080
