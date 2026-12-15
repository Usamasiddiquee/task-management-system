import { Navigate, Route, Routes } from "react-router-dom";
import { ROLES } from "../config/constants";

import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import ViewTasksPage from "../pages/tasks/ViewTasksPage";
import AddTaskPage from "../pages/tasks/AddTaskPage";
import EditTaskPage from "../pages/tasks/EditTaskPage";
import TaskDetailsPage from "../pages/tasks/TaskDetailsPage";
import ViewUsersPage from "../pages/users/ViewUsersPage";
import ProfilePage from "../pages/profile/ProfilePage";
import NotFoundPage from "../pages/errors/NotFoundPage";
import ForbiddenPage from "../pages/errors/ForbiddenPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public pages (centered card layout) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="/404" element={<NotFoundPage />} />
      </Route>

      {/* Logged-in pages (sidebar + navbar layout) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tasks" element={<ViewTasksPage />} />
          <Route path="/tasks/add" element={<AddTaskPage />} />
          <Route path="/tasks/edit/:id" element={<EditTaskPage />} />
          <Route path="/tasks/view/:id" element={<TaskDetailsPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Admin only */}
          <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/users" element={<ViewUsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default AppRoutes;
