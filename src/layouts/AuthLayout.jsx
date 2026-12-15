import { Outlet } from "react-router-dom";

// Centered page used by Login, Register, 403 and 404
function AuthLayout() {
  return (
    <div className="auth-wrapper d-flex align-items-center justify-content-center p-3">
      <Outlet />
    </div>
  );
}

export default AuthLayout;
