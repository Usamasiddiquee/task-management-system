import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import {
    confirmLogout,
    showToast,
    showError
} from "../../utils/sweetAlert";

function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

 const handleLogout = async () => {

    const confirmed = await confirmLogout();

    if (!confirmed) return;

    try {

        await logout();

        navigate("/login");

        showToast("success", "Logged out successfully");

    } catch (error) {

        showError("Logout failed", error.message);
    }
};

  return (
    <header className="app-navbar">
      <button className="btn btn-light" onClick={onToggleSidebar} aria-label="Toggle sidebar">
        <i className="fa-solid fa-bars"></i>
      </button>

      {/* Profile dropdown (uses Bootstrap's dropdown JS) */}
      <div className="dropdown">
        <button
          className="btn border-0 p-0 d-flex align-items-center gap-2"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="avatar">{user.name.charAt(0)}</span>
          <span className="d-none d-md-block text-start lh-sm">
            <span className="d-block fw-semibold">{user.name}</span>
            <small className="text-muted text-capitalize">{user.role}</small>
          </span>
        </button>

        <ul className="dropdown-menu dropdown-menu-end">
          <li>
            <Link className="dropdown-item" to="/profile">
              <i className="fa-regular fa-user me-2"></i>My Profile
            </Link>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <button className="dropdown-item text-danger" onClick={handleLogout}>
              <i className="fa-solid fa-arrow-right-from-bracket me-2"></i>Logout
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
