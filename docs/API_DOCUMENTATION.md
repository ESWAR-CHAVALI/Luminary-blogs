# Luminary Blogs — REST API Documentation

Base URL: `http://localhost:5000/api`

---

## 🔐 Authentication Endpoints

### 1. Register Account
- **POST** `/auth/signup`
- **Request Body**:
  ```json
  {
    "name": "Sophia Chen",
    "email": "sophia@example.com",
    "password": "Password123!",
    "role": "reader",
    "bio": "Tech enthusiast and developer"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Account registered successfully",
    "token": "eyJhbGciOiJIUzI1Ni...",
    "user": { "id": "usr-123", "name": "Sophia Chen", "email": "sophia@example.com", "role": "reader" }
  }
  ```

### 2. Login Account
- **POST** `/auth/login`
- **Request Body**:
  ```json
  {
    "email": "author@luminary.com",
    "password": "Password123!"
  }
  ```

### 3. Google Sign-In
- **POST** `/auth/google`
- **Request Body**:
  ```json
  {
    "email": "google.user@luminary.com",
    "name": "Google Pioneer",
    "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    "googleId": "123456789"
  }
  ```

### 4. Get Current Profile
- **GET** `/auth/profile`
- **Headers**: `Authorization: Bearer <token>`

---

## 📝 Blog Post Endpoints

### 1. Fetch Blog Posts (Search, Filter, Sort, Paginate)
- **GET** `/blogs`
- **Query Parameters**:
  - `search`: Search query string
  - `category`: Filter by category (e.g. `Technology`, `Engineering`)
  - `tag`: Filter by tag
  - `sortBy`: `latest` | `popular` | `most-viewed`
  - `page`: Page number (default `1`)
  - `limit`: Page limit (default `10`)

### 2. Fetch Single Blog Post
- **GET** `/blogs/:id`

### 3. Create Blog Post (Author/Admin)
- **POST** `/blogs`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "title": "Architecting Event Queues",
    "subtitle": "High throughput systems",
    "category": "Engineering",
    "tags": ["Node.js", "Architecture"],
    "content": "<h2>Overview</h2><p>Content body...</p>",
    "coverImage": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    "status": "published"
  }
  ```

### 4. Update Blog Post (Author/Admin)
- **PUT** `/blogs/:id`
- **Headers**: `Authorization: Bearer <token>`

### 5. Delete Blog Post (Author/Admin)
- **DELETE** `/blogs/:id`
- **Headers**: `Authorization: Bearer <token>`

---

## 💬 Comment & Engagement Endpoints

### 1. Get Comments for Blog
- **GET** `/comments/:blogId`

### 2. Post Comment
- **POST** `/comments`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**: `{ "blogId": "blog-01", "content": "Insightful post!" }`

### 3. Toggle Like
- **POST** `/likes`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**: `{ "blogId": "blog-01" }`

### 4. Toggle Bookmark
- **POST** `/bookmarks`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**: `{ "blogId": "blog-01" }`

---

## ⚙️ Admin Endpoints (Admin Only)

### 1. Fetch All Users
- **GET** `/admin/users`

### 2. Ban / Unban User
- **PUT** `/admin/users/ban`
- **Request Body**: `{ "userId": "usr-reader-01", "status": "banned" }`

### 3. Fetch Platform Analytics
- **GET** `/admin/analytics`
