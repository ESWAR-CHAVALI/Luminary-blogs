# Luminary Blogs — System Architecture & Design Specification

## Overview

Luminary Blogs is engineered following clean architecture principles, separating concerns across distinct layers to achieve scalability, maintainability, and security.

```
┌─────────────────────────────────────────────────────────────────┐
│                        React.js Frontend                        │
│   (Vite, Tailwind CSS, Recharts, Lucide Icons, Context State)   │
└────────────────────────────────┬────────────────────────────────┘
                                 │ HTTP REST (JSON / JWT)
┌────────────────────────────────▼────────────────────────────────┐
│                   Node.js / Express.js Backend                  │
│  ├─ Middleware Layer (Helmet, CORS, RateLimiter, Auth, Roles)  │
│  ├─ Controller Layer (Auth, Blog, Comment, Category, Admin)    │
│  └─ Service & Repository Layer (DataStore Abstraction)         │
└────────────────────────────────┬────────────────────────────────┘
                                 │ Firestore Admin SDK
┌────────────────────────────────▼────────────────────────────────┐
│               Firebase Firestore & Authentication               │
│               (Database Collections + OAuth Tokens)             │
└─────────────────────────────────────────────────────────────────┘
```

---

## Architectural Layers

### 1. Presentation Layer (Frontend)
- **State Management**: Context API (`AuthContext`, `ThemeContext`, `ToastContext`) for predictable global state synchronization.
- **Styling & UI**: Tailwind CSS coupled with custom utility classes for frosted glass panels (`glass-panel`), ambient dark mode gradients, micro-interactions, and skeleton loading states.
- **Data Fetching**: Custom API client service pattern (`fetchApi`) with automatic Authorization header injection and error handling.

### 2. Controller & Routing Layer (Backend)
- Express Router modules isolate RESTful resource endpoints (`/api/auth`, `/api/blogs`, `/api/comments`, `/api/likes`, `/api/bookmarks`, `/api/categories`, `/api/admin`).
- Express Middleware pipeline applies security policies:
  - `helmet`: Sets HTTP security headers.
  - `xss-clean`: Prevents cross-site scripting payload injections.
  - `express-rate-limit`: Throttles brute force and spam requests.
  - `authenticateToken`: Verifies JWT tokens and verifies account active status.
  - `authorizeRoles`: Restricts endpoint execution strictly to allowed roles (`author`, `admin`).

### 3. Repository & Data Abstraction Layer
- **Repository Pattern (`DataStore`)**: Decouples business logic from data storage implementations.
- Supports dual operations:
  1. Live Firebase Firestore database when project credentials are provided.
  2. Persistent state engine with pre-seeded data out-of-the-box for instant local development and offline testing.

---

## Security Architecture

1. **Password Hashing**: Passwords stored using `bcryptjs` with salt rounds = 10.
2. **JWT Authentication**: Statestate-less authentication tokens signed with HS256 algorithm and explicit expiration (`7d`).
3. **Role-Based Access Control (RBAC)**:
   - **Reader**: Public reads, likes, bookmarks, comment posting.
   - **Author**: All Reader abilities + CRUD on personal posts and post analytics.
   - **Admin**: All Author abilities + global post deletion, comment moderation, user banning/unbanning, category management, platform analytics charts.
