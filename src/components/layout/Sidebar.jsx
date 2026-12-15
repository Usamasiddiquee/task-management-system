import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import appConfig from "../../config/appConfig";

const menuItems = [
  { to: "/dashboard", label: "Dashboard", icon: "fa-gauge" },
  { to: "/tasks", label: "Manage Tasks", icon: "fa-list-check", end: true },
  { to: "/tasks/add", label: "Add Task", icon: "fa-plus" },
  { to: "/users", label: "Users", icon: "fa-users", adminOnly: true },
  { to: "/profile", label: "My Profile", icon: "fa-user" },
];

function Sidebar({ collapsed, mobileOpen, onClose }) {
  const { isAdmin } = useAuth();

  // Hide admin-only links from normal users
  const visibleItems = menuItems.filter((item) => !item.adminOnly || isAdmin);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-brand">
        <i className="fa-solid fa-circle-check"></i>
        <span className="sidebar-text">{appConfig.appName}</span>
      </div>

      <ul className="sidebar-menu">
        <li className="sidebar-heading">Menu</li>
        {visibleItems.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className="sidebar-link" title={item.label} onClick={onClose}>
              <i className={`fa-solid ${item.icon}`}></i>
              <span className="sidebar-text">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
