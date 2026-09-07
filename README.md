# 📰 NextBlog — Enterprise Publishing Engine with Next.js 15 & TypeScript

[![Next.js](https://img.shields.io/badge/Next.js-v15.2%20(App%20Router)-black.svg?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue.svg?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Material UI](https://img.shields.io/badge/UI-Material%20UI%20v7-007FFF.svg?logo=mui)](https://mui.com/)
[![Database](https://img.shields.io/badge/Database-MySQL%20%7C%20PostgreSQL-4479A1.svg?logo=mysql)](https://www.mysql.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**NextBlog** is a production-ready, full-stack digital publishing platform engineered with **Next.js 15 (App Router), React 19, TypeScript, Material UI (MUI v7), and SQL relational database migrations**. Designed for high SEO discoverability, sub-second page loads, modular content authoring, and secure JWT-based author management.

---

## 🏛️ Architecture & Component Hierarchy

```mermaid
flowchart TD
    Browser["Client Browser (React 19 & Next.js Client Components)"] --> AppRouter["Next.js 15 App Router (/app)"]
    
    subgraph App Router Pages & Layouts
        AppRouter --> RootLayout["Root Layout (Navbar & Toastify Provider)"]
        RootLayout --> HomePage["Home Feed (/)"]
        RootLayout --> WritePage["Markdown/Rich Authoring (/write)"]
        RootLayout --> SettingsPage["Profile Settings (/settings)"]
        RootLayout --> AuthPages["Auth Handlers (/login, /register, /logout)"]
    end
    
    subgraph Backend API & Middleware
        AppRouter --> APIRoutes["Next.js Route Handlers (/api)"]
        APIRoutes --> AuthMW["JWT & Bcrypt Verification"]
        APIRoutes --> MulterUpload["Multer Media Processing Engine"]
    end
    
    subgraph Data Persistence
        APIRoutes --> SQLPool["Relational Connection Pool (mysql2 / pg)"]
        SQLPool --> RelationalDB[("SQL Database (Users & Blogs Schema)")]
    end
```

---

## ✨ Core Engineering Features

- **⚡ Next.js 15 App Router Architecture:** Utilizes modern nested server components and client boundaries for zero-waterfall data fetching and optimal Core Web Vitals (LCP < 1.2s).
- **🎨 Material UI (MUI v7) + Tailwind:** Polished design system with responsive typography, custom theme palettes, dynamic drawer navigation, and accessible forms.
- **🔐 Robust Identity & Security:** Multi-factor password hashing using `bcrypt` (salt rounds 10), stateless JWT tokens with HTTP-only cookies, and SQL parameterization to eliminate injection vectors.
- **🖼️ Multipart Media Pipeline:** Integrated `multer` pipeline for multipart media uploads, resizing, and static asset distribution under `/public/uploads/`.
- **📋 React Hook Form + Yup Validation:** Strictly typed client & server validation schemas guaranteeing zero invalid payload submissions.

---

## 🗄️ Relational Database Schema

```sql
-- Users Entity
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Blog Posts Entity
CREATE TABLE blogs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author_id INT NOT NULL,
  fileUrl VARCHAR(500),
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);
```
*(Migration scripts available in `docs/schema_migrations.sql`)*

---

## 🚀 Quickstart Guide

### Prerequisites
- **Node.js**: `v18.x` or `v20.x`
- **Database**: MySQL `8.x` or PostgreSQL `15+`
- **npm** or **yarn**

### 1. Installation
```bash
git clone https://github.com/Vaishnavi-Karil/blog_app.git
cd blog_app
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
# Configure your SQL database credentials in .env
```

### 3. Database Migration
Run the schema initialization query against your database:
```bash
mysql -u root -p blog_app_db < docs/schema_migrations.sql
```

### 4. Development Server
```bash
npm run dev
# Open http://localhost:3000 in your browser
```

### 5. Production Build
```bash
npm run build
npm start
```

---

## 👩‍💻 Author & Maintainer

**Vaishnavi Karil**  
*Senior Full Stack MERN & Next.js Engineer | Pune, India / Open to Germany Relocation*  
- 💼 LinkedIn: [Vaishnavi Karil](https://www.linkedin.com/in/vaishnavi-karil/)  
- 💻 GitHub: [@Vaishnavi-Karil](https://github.com/Vaishnavi-Karil)  
- 📧 Email: [vaishnavigkaril@gmail.com](mailto:vaishnavigkaril@gmail.com)
