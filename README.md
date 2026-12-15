# Task Management System (Frontend)

React + Vite frontend for a Task Management System. It runs fully on **dummy data** (saved in `localStorage`), so no backend is needed yet. The service layer is ready to be switched to a PHP REST API later.

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Optional: copy `.env.example` to `.env` to change the app name or the future API URL.

## Demo logins

| Role  | Email             | Password |
|-------|-------------------|----------|
| Admin | admin@example.com | admin123 |
| User  | user@example.com  | user123  |

Other dummy users: `sara@example.com / sara123`, `rahul@example.com / rahul123`.
New accounts created on the Register page are always normal users.

## Tech stack

React, Vite, Bootstrap 5, Font Awesome, SweetAlert2, React Router DOM, plain JavaScript (JSX), custom CSS.

## What works

- Login, Register, Logout, form validation, password show/hide
- Protected routes (`ProtectedRoute`) and role routes (`RoleRoute`)
- Simulated session expiry (30 minutes, change `sessionMinutes` in `src/config/appConfig.js`)
- Dashboard: stat cards, progress overview and recent tasks (update when tasks change)
- Manage Tasks: list, search by title, filter by status / priority (and user for admin), pagination, quick-view modal, change status, edit, delete (SweetAlert2 confirm)
- Add / Edit task with reusable form and validation
- Admin: sees all tasks with owner info, can filter by user, Users page with per-user task statistics
- Profile page (view and edit name / email, role)
- 403 and 404 pages
- Loading skeletons, empty states and error states

## How roles work

| | Admin | User |
|---|---|---|
| Tasks | All users' tasks | Only own tasks |
| Task owner field | Can choose | Hidden (always self) |
| `/users` page | Yes | Redirected to 403 |

Frontend checks are for demonstration only. Real security will be done in the PHP backend.

## Folder structure (short)

```
src/
  assets/css/     one CSS file per area (variables, layout, sidebar...)
  components/     reusable UI (common, layout, dashboard, tasks)
  layouts/        AuthLayout (centered) and AdminLayout (sidebar + navbar)
  pages/          one folder per feature
  context/        AuthContext, TaskContext (global state)
  hooks/          useAuth, useTasks, useUsers, useTask
  routes/         AppRoutes, ProtectedRoute, RoleRoute
  services/       authService, taskService, userService  <-- dummy API
  data/           dummyUsers, dummyTasks, dummyRoles
  utils/          sweetAlert, validation, storage, dateFormatter
  config/         constants, appConfig
```

## Connecting the PHP API later

Pages never read `localStorage` directly. Only the files in `src/services/` do. To connect the backend, replace the body of each service function with a `fetch()` call:

| Service function | Endpoint |
|---|---|
| `authService.register` | POST /api/auth/register |
| `authService.login` | POST /api/auth/login |
| `authService.logout` | POST /api/auth/logout |
| `authService.getSession` | GET /api/auth/me |
| `taskService.getTasks` | GET /api/tasks |
| `taskService.getTaskById` | GET /api/tasks/:id |
| `taskService.createTask` | POST /api/tasks |
| `taskService.updateTask` | PUT /api/tasks/:id |
| `taskService.deleteTask` | DELETE /api/tasks/:id |
| `userService.getUsers` | GET /api/users |

Notes for the backend:
- Task fields: `id, title, description, status (todo | in-progress | done), priority (low | medium | high), due_date (YYYY-MM-DD), user_id, created_at`.
- The list endpoint should return `owner_name` and `owner_email` (a JOIN with users) for the admin view.
- Services throw an `Error` with a `status` property (403 / 404). Keep that when switching to real API errors.

## Reset dummy data

Open the browser console and run `localStorage.clear()`, then refresh.
