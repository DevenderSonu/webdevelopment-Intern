# Full-Stack Web Development Project

A full-stack web application built with **Astro** (frontend) and **Hono** (backend). This project demonstrates modern web development practices with a focus on performance and developer experience.

---

## 📁 Project Structure

```
webdevelop/
├── astro-frontend/          # Astro frontend application
│   ├── src/
│   │   ├── components/      # React components (counter.jsx, hero.jsx)
│   │   ├── pages/           # Astro pages (index, about, article)
│   │   ├── images/          # Image assets
│   │   └── styles/          # Global CSS styles
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   ├── tsconfig.json        # TypeScript configuration
│   └── astro.config.mjs     # Astro configuration
│
├── hono-backend/            # Hono backend API server
│   ├── src/
│   │   └── index.ts         # Main server file with routes
│   ├── public/
│   │   └── images/          # Backend static images
│   ├── package.json         # Backend dependencies
│   ├── tsconfig.json        # TypeScript configuration
│   └── dist/                # Compiled JavaScript (after build)
│
└── README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 22.12.0 or higher
- npm or yarn

### Setup Instructions

#### **1. Frontend (Astro)**
```bash
cd astro-frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

**Frontend URL:** `http://localhost:4321/`

---

#### **2. Backend (Hono)**
```bash
cd hono-backend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

**Backend URL:** `http://localhost:4000/`

---

## 📚 What I Learned

### **Astro Framework**
- ✅ Server-side rendering with Astro components
- ✅ React component integration within Astro
- ✅ File-based routing system
- ✅ CSS styling with Tailwind CSS
- ✅ Static site generation and optimization

### **Hono Framework**
- ✅ Building fast REST APIs with Hono
- ✅ Server-side form handling with `useActionState`
- ✅ OpenAPI/Swagger documentation setup
- ✅ CORS middleware configuration
- ✅ Static file serving with `serveStatic`
- ✅ TypeScript support for type-safe APIs

---

## 🔗 API Endpoints

### **Root Endpoint**
- **GET** `/` - Returns a welcome HTML page with styled interface

### **User API**
- **GET** `/user` - Returns user information in JSON format
  ```json
  {
    "name": "Sonu",
    "role": "Intern"
  }
  ```

### **API Documentation**
- **GET** `/docs` - OpenAPI/Swagger documentation (auto-generated)

### **Static Files**
- **GET** `/images/*` - Serve static images from `public/images/`

---

## 🛠 Key Features

### Frontend Features
- ✨ Interactive counter component with React
- 🎨 Beautiful hero section with animations
- 📱 Responsive design with Tailwind CSS
- 🔗 Multiple pages (Home, About, Article)

### Backend Features
- 🚀 High-performance API server
- 📖 Automatic OpenAPI documentation
- 🔐 CORS support for cross-origin requests
- 🖼 Static file serving (images, assets)
- ✅ Type-safe API with Zod validation

---

## 📦 Dependencies

### Frontend (Astro)
- `astro` - Static site generator
- `@astrojs/react` - React integration
- `react` & `react-dom` - UI library
- `tailwindcss` - Utility CSS framework
- `@tailwindcss/vite` - Tailwind Vite plugin

### Backend (Hono)
- `hono` - Web framework
- `@hono/node-server` - Node.js server adapter
- `@hono/zod-openapi` - OpenAPI with Zod
- `zod` - TypeScript-first schema validation
- `cors` - CORS middleware

---

## 🧪 Running Both Services Simultaneously

Open two terminals:

**Terminal 1 - Frontend:**
```bash
cd astro-frontend && npm run dev
```

**Terminal 2 - Backend:**
```bash
cd hono-backend && npm run dev
```

Then access:
- Frontend: http://localhost:4321/
- Backend API: http://localhost:4000/
- API Docs: http://localhost:4000/docs

---

## 📝 Scripts

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run astro    # Run astro commands
```

### Backend Scripts
```bash
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript
npm start        # Run compiled production build
```

---

## 🔧 Configuration

### Frontend Configuration
- **Astro Config:** [astro-frontend/astro.config.mjs](astro-frontend/astro.config.mjs)
- **TypeScript Config:** [astro-frontend/tsconfig.json](astro-frontend/tsconfig.json)

### Backend Configuration
- **TypeScript Config:** [hono-backend/tsconfig.json](hono-backend/tsconfig.json)

---

## 📧 About

This project showcases full-stack web development with modern JavaScript frameworks. It's built to demonstrate:
- Frontend: Component-based architecture with Astro
- Backend: RESTful API design with Hono
- DevOps: Git version control and deployment-ready structure

---

## 🎓 Learning Path

1. **Started with Astro** - Understanding component-based frontend architecture
2. **Moved to Hono** - Learning backend API development
3. **Combined Both** - Creating a complete full-stack application
4. **Next Steps:** Deployment, database integration, authentication

---

## 📞 Support

For questions or issues:
1. Check the official documentation:
   - [Astro Docs](https://docs.astro.build)
   - [Hono Docs](https://hono.dev)
2. Review the code in respective folders
3. Check the API documentation at `/docs` endpoint

---

**Created with ❤️ by Sonu**

Last Updated: May 9, 2026
