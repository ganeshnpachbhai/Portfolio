import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ExternalLink, LogOut, User, Menu } from "lucide-react";

const AdminHeader = ({ onToggleSidebar }) => {
  const { user, logoutUser } = useAuth();

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          type="button"
          className="sidebar-toggle-btn mobile-only"
          onClick={onToggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>
        <span className="admin-header-title">CMS Dashboard</span>
      </div>

      <div className="admin-header-right">
        <Link to="/" target="_blank" className="admin-header-link">
          <ExternalLink size={16} />
          <span>View Public Site</span>
        </Link>

        <div className="admin-user-info">
          <User size={16} className="user-icon" />
          <span className="user-name">{user?.username || "Admin"}</span>
        </div>

        <button
          type="button"
          className="admin-logout-btn"
          onClick={logoutUser}
          title="Sign Out"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
