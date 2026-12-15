import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Sidebar + top navbar + page content (used by all logged-in pages)
function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false); // desktop: narrow sidebar
  const [mobileOpen, setMobileOpen] = useState(false); // mobile: slide-in sidebar

  const handleToggle = () => {
    if (window.innerWidth < 992) setMobileOpen(!mobileOpen);
    else setCollapsed(!collapsed);
  };

  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className={`sidebar-overlay ${mobileOpen ? "show" : ""}`} onClick={() => setMobileOpen(false)}></div>

      <div className={`app-main ${collapsed ? "collapsed" : ""}`}>
        <Navbar onToggleSidebar={handleToggle} />
        <main className="app-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default AdminLayout;
