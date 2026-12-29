# Yomal Peiris — Personal Developer Portfolio

Personal developer portfolio website for **Yomal Peiris** (Software Developer & Computer Science Undergraduate at UCSC), built with React, Vite, Tailwind CSS, Express.js, and MongoDB, architected for serverless deployment on Vercel.

---

## Tech Stack

- **Frontend:** React 18 (JavaScript), Vite 6, Tailwind CSS 3, React Router 6, Lucide React
- **Backend:** Node.js, Express.js 4, MongoDB, Mongoose 8
- **Deployment:** Vercel (Static SPA build + Serverless Express API via `api/index.js`)

---

## Project Architecture

```text
portfolio/
├── api/
│   └── index.js                # Vercel serverless API entry point
├── client/
│   ├── public/
│   │   ├── images/             # Project UI preview SVGs
│   │   └── resume.pdf          # Downloadable resume PDF
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── admin/          # ProtectedRoute, AdminSidebar, AdminHeader, AdminModuleCard
│   │   │   ├── common/         # Button, SectionHeader, ThemeToggle, CodeProfileCard, ProjectCard, TechIcon
│   │   │   ├── layout/         # Navbar, Footer, PublicLayout, AdminLayout
│   │   │   └── sections/       # HomeSection, AboutSection, ProjectsSection, SkillsSection, ContactSection
│   │   ├── context/            # ThemeContext, AuthContext
│   │   ├── data/               # Structured portfolio content (portfolioData.js)
│   │   ├── hooks/              # useTheme, useActiveSection, useAuth
│   │   ├── pages/              # HomePage, AdminLoginPage, AdminDashboardPage, NotFoundPage
│   │   ├── services/           # Frontend API client (api.js)
│   │   ├── utils/              # Smooth section anchor helper
│   │   ├── App.jsx
│   │   ├── index.css           # Global light/dark CSS variables & Tailwind layers
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/                 # Environment loader & serverless-cached Mongoose connection
│   ├── controllers/            # Route controllers (healthController.js)
│   ├── middleware/             # Centralized 404 & error handling
│   ├── models/                 # Mongoose schemas (Project, Skill, Profile, ContactMessage)
│   ├── routes/                 # Modular Express routers (/api, /api/health)
│   ├── services/               # Backend business logic services
│   ├── app.js                  # Express app instance (no persistent listen call)
│   └── server.js               # Local development server entry point
├── .env.example
├── .gitignore
├── package.json
└── vercel.json
```

---

## Local Development

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment Variables (Optional for Phase 1)

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

Leave `MONGODB_URI` empty until a MongoDB database is ready; the backend starts cleanly in foundation mode without database credentials.

### 3. Start Frontend & Backend Together

```bash
npm run dev
```

- **Frontend (Vite):** `http://localhost:5173` (proxies `/api` requests to `http://localhost:5000`)
- **Backend Health Check:** `http://localhost:5000/api/health`

Or run them individually:

```bash
npm run dev:client
npm run dev:server
```

### 4. Production Build Check

```bash
npm run build
```
