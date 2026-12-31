# Yomal Peiris — Personal Developer Portfolio

Personal developer portfolio website for **Yomal Peiris** (Software Developer & Computer Science Undergraduate at UCSC), built with React, Vite, Tailwind CSS, Express.js, and MongoDB, architected for local full-stack development and serverless deployment on Vercel.

---

## Tech Stack

- **Frontend:** React 18 (JavaScript), Vite 6, Tailwind CSS 3, React Router 6, Lucide React
- **Backend:** Node.js, Express.js 4, MongoDB Atlas, Mongoose 8
- **Authentication & Security:** `bcryptjs` (12 rounds), HTTP-only signed JWT session cookies (`jsonwebtoken`, `cookie-parser`), `helmet`, CORS origin whitelist, NoSQL injection key sanitization, and endpoint rate limiting
- **Deployment Architecture:** Vercel (Static SPA build + Serverless Express API via `api/index.js`)

---

## Project Architecture

```text
portfolio/
├── api/
│   └── index.js                      # Vercel serverless API entry point
├── client/
│   ├── public/
│   │   ├── images/                   # Project UI preview SVGs
│   │   └── resume.pdf                # Downloadable resume PDF
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/                # ProtectedRoute, AdminSidebar, AdminHeader, AdminModuleCard, ConfirmDialog
│   │   │   ├── common/               # Button, SectionHeader, ThemeToggle, CodeProfileCard, ProjectCard, TechIcon
│   │   │   ├── layout/               # Navbar, Footer, PublicLayout, AdminLayout
│   │   │   └── sections/             # HomeSection, AboutSection, ProjectsSection, SkillsSection, ContactSection
│   │   ├── context/                  # ThemeContext, AuthContext, PortfolioContext
│   │   ├── data/                     # Baseline fallback portfolio content (portfolioData.js)
│   │   ├── hooks/                    # useTheme, useActiveSection, useAuth, usePortfolio
│   │   ├── pages/                    # HomePage, AdminLoginPage, AdminDashboardPage, AdminProjectsPage,
│   │   │                             # AdminSkillsPage, AdminProfilePage, AdminMessagesPage, NotFoundPage
│   │   ├── services/                 # Centralized API client (api.js)
│   │   ├── utils/                    # Smooth section anchor helper
│   │   ├── App.jsx
│   │   ├── index.css                 # Global light/dark CSS variables & Tailwind layers
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/                       # env.js, serverless-cached Mongoose db.js
│   ├── controllers/                  # health, auth, admin, project, skill, profile, contact controllers
│   ├── middleware/                   # authMiddleware, securityMiddleware, validateMiddleware, errorMiddleware
│   ├── models/                       # AdminUser, Project, Skill, Profile, ContactMessage
│   ├── routes/                       # Modular Express routers (/api/*)
│   ├── scripts/                      # initAdmin.js, seedDevData.js, verifyPhase2.js
│   ├── services/                     # healthService.js, defaultPortfolioData.js
│   ├── app.js                        # Express app instance (no persistent listen call)
│   └── server.js                     # Local development server entry point
├── .env.example
├── .gitignore
├── package.json
└── vercel.json
```

---

## Local Development Setup

### 1. Install Dependencies

```powershell
npm run install:all
```

### 2. Configure Local `.env`

Copy `.env.example` to `.env` in the project root and populate:

- `MONGODB_URI`: MongoDB Atlas connection string pointing to `/portfolio_dev`
- `MONGODB_DB_NAME`: `portfolio_dev` (isolates local development from production)
- `JWT_SECRET`: High-entropy random secret (minimum 32 characters)
- `ADMIN_EMAIL` & `ADMIN_PASSWORD`: Initial local administrator credentials

Make sure your current IP address is added in **MongoDB Atlas -> Security -> Network Access -> IP Access List**.

### 3. Initialize Development Database & Administrator

```powershell
# Seed initial admin user + non-destructive baseline profile, projects, and skills in portfolio_dev
npm run seed:dev

# Or initialize/verify only the administrator account
npm run seed:admin
```

### 4. Start Frontend & Backend Locally

```powershell
npm run dev
```

- **Public Portfolio:** `http://localhost:5173`
- **Admin Dashboard:** `http://localhost:5173/admin`
- **Backend Health Check:** `http://localhost:5000/api/health`

Or run them separately:

```powershell
npm run dev:server
npm run dev:client
```

### 5. Run Local Integration Tests & Production Build Check

```powershell
# Execute database, REST API, authentication, validation, and security integration tests against portfolio_dev
npm run test:backend

# Build production frontend bundle
npm run build
```
