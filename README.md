# NETRASYS NEXUS

<div align="center">
  <img src="https://i.imgur.com/your-logo.png" alt="NETRASYS Logo" width="200"/>
  
  **AI-Powered Innovation & Intelligent Systems**
  
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
</div>

---

## 📋 Overview

NETRASYS NEXUS is a full-stack web application showcasing cutting-edge AI, machine learning, and automation solutions. Built with modern technologies and best practices.

### 🌟 Features

- 🎨 **Modern UI/UX** - Futuristic design with Tailwind CSS and Framer Motion animations
- ⚡ **High Performance** - Optimized with lazy loading, code splitting, and caching
- 🔒 **Secure Backend** - Express.js with rate limiting, CORS, and input validation
- 📧 **Contact System** - Integrated email notifications with Nodemailer
- 🗄️ **Database** - MongoDB with Mongoose ODM
- 📱 **Responsive** - Mobile-first design approach
- ♿ **Accessible** - WCAG compliant with ARIA labels
- 🔍 **SEO Optimized** - Meta tags and Open Graph support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/msmahatha/netrasys-nexus.git
   cd netrasys-nexus
   ```

2. **Install dependencies:**
   ```bash
   # Install root dependencies
   bun install
   
   # Install server dependencies
   cd server
   bun install
   cd ..
   ```

3. **Set up environment variables:**
   ```bash
   # Server environment
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB:**
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Or with Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

5. **Run the application:**
   ```bash
   # Option 1: Run both frontend and backend together
   npm run dev:all
   
   # Option 2: Run separately in different terminals
   # Terminal 1 - Frontend
   bun run dev
   
   # Terminal 2 - Backend
   cd server && bun run dev
   ```

6. **Access the application:**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:5000/api/v1

## 🏗️ Project Structure

```
netrasys-nexus/
├── src/                      # Frontend source
│   ├── components/           # React components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── Navigation.tsx
│   │   ├── HeroFuture.tsx
│   │   ├── Services.tsx
│   │   └── ...
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utilities and API client
│   ├── pages/               # Page components
│   └── App.tsx              # Main app component
├── server/                   # Backend source
│   ├── src/
│   │   ├── config/          # Configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   └── utils/           # Utilities
│   ├── .env                 # Environment variables
│   └── package.json
├── public/                   # Static assets
└── package.json             # Root package.json
```

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI, Radix UI
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router v6
- **State Management:** React Query (TanStack Query)
- **Forms:** React Hook Form + Zod validation

### Backend
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (ready for implementation)
- **Email:** Nodemailer
- **Validation:** Joi / Express Validator
- **Security:** Helmet, CORS, Rate Limiting
- **Logging:** Winston

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Endpoints

#### Health Check
```http
GET /api/v1/health
```

#### Contact Management
```http
POST   /api/v1/contact              # Submit contact form
GET    /api/v1/contact              # Get all contacts
GET    /api/v1/contact/:id          # Get contact by ID
PATCH  /api/v1/contact/:id/status   # Update status
DELETE /api/v1/contact/:id          # Delete contact
```

#### Projects
```http
GET    /api/v1/projects             # Get all projects
GET    /api/v1/projects/:id         # Get project by ID
POST   /api/v1/projects             # Create project
PUT    /api/v1/projects/:id         # Update project
DELETE /api/v1/projects/:id         # Delete project
```

#### Newsletter
```http
POST   /api/v1/newsletter/subscribe    # Subscribe
POST   /api/v1/newsletter/unsubscribe  # Unsubscribe
GET    /api/v1/newsletter/subscribers  # Get subscribers
```

See [BACKEND_GUIDE.md](./BACKEND_GUIDE.md) for detailed API documentation.

## 🔧 Development

### Available Scripts

```bash
# Frontend
npm run dev              # Start frontend dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Backend
npm run dev:server       # Start backend dev server
npm run build:server     # Build backend

# Both
npm run dev:all          # Start both frontend and backend
```

### Code Quality

```bash
# Linting
npm run lint

# Type checking
tsc --noEmit
```

## 📦 Deployment

### Frontend (Vercel/Netlify)

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy `dist` folder to your hosting platform

3. Set environment variables:
   ```
   VITE_API_URL=https://your-api-url.com/api/v1
   ```

### Backend (Railway/Heroku/DigitalOcean)

1. Build the server:
   ```bash
   cd server
   npm run build
   ```

2. Set environment variables on your hosting platform

3. Start command: `npm start`

See [server/README.md](./server/README.md) for detailed deployment instructions.

## 🔐 Environment Variables

### Frontend (optional)
```env
VITE_API_URL=http://localhost:5000/api/v1
```

### Backend (required)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
CORS_ORIGIN=https://your-frontend-url.com
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 📧 Contact

**NETRASYS** - contact@netrasys.ai

Project Link: [https://github.com/msmahatha/netrasys-nexus](https://github.com/msmahatha/netrasys-nexus)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [MongoDB](https://www.mongodb.com/) - Database platform

---

<div align="center">
  Made with ❤️ by NETRASYS Team
</div>

---

## 📚 Additional Resources

- [Frontend Documentation](./src/README.md)
- [Backend Documentation](./server/README.md)
- [Development Guide](./BACKEND_GUIDE.md)
- [API Documentation](./server/README.md#api-endpoints)

## 🐛 Known Issues

None currently. Please report issues on GitHub.

## 🔄 Changelog

### Version 1.0.0 (Current)
- Initial release
- Full-stack implementation
- Contact form with email integration
- Project showcase
- Newsletter subscription
- Responsive design
- Performance optimizations

---

## 💡 How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/de322513-730d-41ae-afc4-1ead24358139) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/de322513-730d-41ae-afc4-1ead24358139) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
