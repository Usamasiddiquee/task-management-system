import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="auth-wrapper d-flex align-items-center justify-content-center p-3">
      <Outlet />
    </div>
  );
}

export default AuthLayout;
