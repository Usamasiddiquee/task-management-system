# Task Management System

Full-stack task management application built for the PHP / MySQL / React Developer assessment.

## Tech Stack

- Frontend: React, Vite, Bootstrap 5, React Router, Font Awesome, SweetAlert2
- Backend: Core PHP (OOP), Composer, MySQLi, JWT and REST APIs
- Database: MySQL / MariaDB

## Features

- Admin and user login, registration and logout with JWT authentication
- Role-based authorization and password hashing
- Task CRUD, status updates, search, filters and server-side pagination
- Dashboard statistics, user listing and profile management
- Input validation, prepared statements and error handling

Admins can manage all tasks; regular users can manage only their own tasks.

## Installation

### 1. Database

Start MySQL, create `task_management_system` in phpMyAdmin and import `backend/database/task_management_system.sql`. Ensure the roles table contains `1 = admin` and `2 = user`.

### 2. Backend

From the project root:

```bash
cd backend
composer install
```

Copy `backend/.env.example` to `backend/.env`, configure database credentials and generate a JWT secret:

```bash
php -r "echo bin2hex(random_bytes(32));"
```

Paste the output into `JWT_SECRET` in `.env`. Create an admin and start PHP:

```bash
php database/seed.php
php -S localhost:8000 -t public public/index.php
```

Admin email: `newadmin@example.com`. Use the password entered during seeding. Regular users can register from the application.

### 3. Frontend

Open a second terminal in the project root. Create a root `.env` from `.env.example` and set `VITE_API_URL=http://localhost:8000/api`.

```bash
npm ci
npm run dev
```

Open http://localhost:5173. The backend runs at http://localhost:8000/api. The backend CORS origin must match the frontend URL.

## Database Optimization

The schema uses primary and foreign keys, unique email and token-hash indexes, and task indexes including `(user_id, status)` for owner-scoped filtering. Server-side pagination uses `LIMIT` and `OFFSET`.

Example verification queries:

```sql
EXPLAIN SELECT id FROM users WHERE email = 'admin@example.com';
EXPLAIN SELECT id, title FROM tasks WHERE user_id = 2 AND status = 'todo' LIMIT 5;
EXPLAIN SELECT id FROM tasks WHERE due_date < CURDATE() AND status <> 'done';
```

Run EXPLAIN against the imported database to inspect the actual query plans.

## Assessment Completion

- Task 1: Full-stack CRUD application — implemented
- Task 2: Authentication and authorization — implemented
- Task 3: Database design and optimization — schema, indexes and example verification queries included

Optional Tasks 4–7 (Docker, Node.js/PostgreSQL, AWS/GCP and AI integration) were not implemented.

**Time Spent:** Approximately 9.5 hours across two days.

**Author:** Usama Siddiquee
