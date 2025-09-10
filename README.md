# 📧 Centralized Email Manager

This project is a full-stack application for managing multiple email accounts via IMAP.
It provides a NestJS backend (API + analytics) and a Next.js frontend (UI).

📂 Project Structure
.
├── backend   # NestJS server (IMAP sync, analytics, search, accounts)
└── frontend  # Next.js app (UI for accounts, emails, analytics, search)

## ⚙️ Backend (NestJS)

Folder: backend

🔧 Requirements

Node.js (>= 18)

Yarn or npm

MongoDB (Atlas or local)

Redis (for caching/queues)

🚀 Setup
```bash
cd backend

# Install dependencies
npm install   # or npm install

▶️ Run
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

API will run at: https://lucid-assignment.onrender.com

## 📌 API Endpoints

Accounts

POST /imap/accounts → Add new IMAP account

GET /imap/accounts → List accounts

Emails

GET /imap/emails/:accountId?limit=20&page=1 → Get paginated emails

Search

GET /search?q=...&page=1&limit=20 → Search emails

Analytics

GET /analytics/:accountId → Domain and sender stats

## 🎨 Frontend (Next.js)

Folder: frontend

🔧 Requirements

Node.js (>= 18)

Yarn or npm

🚀 Setup
```bash
cd frontend

# Install dependencies
npm install   # or npm install

▶️ Run
# Development
npm run dev

# Build & Production
npm run build
npm start
```


App will run at: https://lucid-assignment.vercel.app

## 📑 Frontend Pages

/accounts → Manage IMAP accounts (Add, List, Navigate to Emails/Analytics)

/emails/[accountId] → View paginated emails for an account

/search → Search across emails

/analytics/[accountId] → View analytics (sender domains, stats, etc.)

⚡ Deployment
Redis in render free plan(Not persitent)
Nestjs in render
Nextjs in render
