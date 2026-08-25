import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  User,
  Wrench,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Trophy,
  Mail,
  LogOut,
  X,
  Code2,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", path: "/admin-dashboard", icon: LayoutDashboard, end: true },
  { label: "Profile", path: "/admin-dashboard/profile", icon: User },
  { label: "Skills", path: "/admin-dashboard/skills", icon: Wrench },
  { label: "Projects", path: "/admin-dashboard/projects", icon: FolderGit2 },
  { label: "Experience", path: "/admin-dashboard/experience", icon: Briefcase },
  { label: "Education", path: "/admin-dashboard/education", icon: GraduationCap },
  { label: "Achievements", path: "/admin-dashboard/achievements", icon: Trophy },
  { label: "Messages", path: "/admin-dashboard/messages", icon: Mail },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logoutUser } = useAuth();

  return (
    <>
      {isOpen && <div className="sidebar-backdrop mobile-only" onClick={onClose} />}

      <aside className={`admin-sidebar ${isOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Code2 size={20} />
          </div>
          <span className="sidebar-title">Portfolio CMS</span>
          <button
            type="button"
            className="sidebar-close-btn mobile-only"
            onClick={onClose}
            aria-label="Close Sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-link sidebar-logout"
            onClick={logoutUser}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
