import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Only users with an allowed role can see the routes inside
function RoleRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }
  return <Outlet />;
}

export default RoleRoute;
