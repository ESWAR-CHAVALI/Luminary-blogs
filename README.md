# Luminary Blogs — Modern Publishing & Knowledge Platform

> A full-stack, production-ready blog publishing platform featuring React.js frontend, Node.js + Express.js backend, Firebase Firestore & Authentication integration, JWT session management, Tailwind CSS with custom glassmorphism design, role-based access control, rich text editing, and Recharts analytics dashboards.

---

## 🌟 Key Features

- **Multi-Role Access Control**:
  - **Reader**: Search, filter by category/tag, read articles, like, bookmark, comment, and share.
  - **Author**: All Reader capabilities + write rich-text articles, manage drafts, publish, edit/delete own posts, and inspect post metrics.
  - **Admin**: All Author capabilities + platform analytics charts, user moderation (ban/unban/delete), global article moderation, and category management.
- **Rich Text Editor**: HTML & Rich text formatting toolbar (Bold, Italic, Headings, Bullet/Numbered lists, Code blocks, Blockquotes, Links, Images, Tables) with live Markdown/HTML preview tab.
- **Modern Glassmorphic Dark UI**: Custom dark/light mode toggle with frosted glass backdrop, ambient gradients, reading progress bar, sticky table of contents, and skeleton loaders.
- **Analytics Dashboards**: Recharts visualizations for user growth, monthly posts, page views, and category breakdown.
- **Dual Data Engine Support**: Seamlessly connects to live Firebase Firestore DB or operates out-of-the-box using the built-in persistent DataStore.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, Recharts, React Router v6
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `express-rate-limit`, `xss-clean`
- **Database / Auth**: Firebase Firestore DB, Firebase Authentication, Firebase Admin SDK
- **Documentation**: Markdown API reference, System Architecture diagram, ER diagram, Deployment guide

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### 1. Clone & Setup Backend
```bash
cd backend
npm install
npm run dev
```
The API server will run at `http://localhost:5000`.

### 2. Setup & Launch Frontend
In a separate terminal window:
```bash
cd frontend
npm install
npm run dev
```
The application UI will open at `http://localhost:3000`.

---

## ⚡ Quick Demo Accounts (Pre-configured)

Use these preset accounts on the Sign In page to immediately test different role capabilities:

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@luminary.com` | `Password123!` | Full admin panel, user moderation, analytics, post/category management |
| **Author** | `author@luminary.com` | `Password123!` | Write blogs, manage drafts, publish, post analytics |
| **Reader** | `reader@luminary.com` | `Password123!` | Read blogs, search, comment, like, bookmark |

---

## 📚 Technical Documentation

Explore detailed documentation in the `./docs` directory:
- [System Architecture](file:///b:/Luminary%20blogs/docs/ARCHITECTURE.md)
- [REST API Reference](file:///b:/Luminary%20blogs/docs/API_DOCUMENTATION.md)
- [Entity Relationship & Database Schemas](file:///b:/Luminary%20blogs/docs/ER_DIAGRAM.md)
- [Deployment Guide](file:///b:/Luminary%20blogs/docs/DEPLOYMENT_GUIDE.md)
- [Environment Variables Guide](file:///b:/Luminary%20blogs/docs/ENVIRONMENT_VARIABLES.md)

---

## 📄 License
This project is licensed under the MIT License.
