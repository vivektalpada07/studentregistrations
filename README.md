# Weekly Checkpoint 4 — School Students Registration App

**Student:** Vivek Talpada  
**Student ID:** 2425847  
**Course:** IA730001 – Advanced Application Development  
**Due:** 27 May 2026

---

## Project Overview

A full-stack School Students Registration & Login application with:

- **Frontend:** React + TypeScript (Vite), PWA with Service Worker
- **Backend:** Node.js + Express REST API
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens) with bcrypt password hashing

---

## Project Structure

```
VivekCheckpoint4/
├── frontend/               # React + TypeScript (Vite PWA)
│   └── src/
│       ├── pages/          # RegisterPage, LoginPage, DashboardPage
│       ├── services/       # Axios API calls
│       ├── utils/          # auth.ts (JWT), serviceWorkerRegistration.ts
│       └── types/          # TypeScript interfaces
│
└── backend/                # Node/Express API
    └── src/
        ├── models/         # Student Mongoose schema
        ├── routes/         # authRoutes (register, login, profile)
        ├── middleware/      # authMiddleware (JWT protect)
        └── utils/          # jwtUtils (generate, verify)
```

---

## Setup & Running

### Prerequisites
- Node.js v18+
- MongoDB running locally on port 27017

### Backend

```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint              | Description              | Auth Required |
|--------|-----------------------|--------------------------|---------------|
| POST   | /api/auth/register    | Register a new student   | No            |
| POST   | /api/auth/login       | Login, receive JWT token | No            |
| GET    | /api/auth/profile     | Get student profile      | Yes (Bearer)  |

---

## Features

- Student registration: Name, Email, Contact Number, Gender, Password
- Password hashing with bcryptjs (salt rounds: 10)
- JWT-based authentication (1-day expiry)
- Protected dashboard route (redirects if not authenticated)
- PWA: Service Worker for offline caching via Vite PWA Plugin
- Client-side form validation
- React Router for SPA navigation
