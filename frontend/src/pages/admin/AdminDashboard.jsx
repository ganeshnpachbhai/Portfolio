import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getProjects,
  getSkills,
  getExperience,
  getEducation,
  getAchievements,
  getContactMessages,
} from "../../services/portfolioService";
import {
  FolderGit2,
  Wrench,
  Briefcase,
  Trophy,
  Mail,
  Plus,
  ArrowRight,
  Clock,
} from "lucide-react";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    experience: 0,
    achievements: 0,
    unreadMessages: 0,
    totalMessages: 0,
  });

  const [recentProjects, setRecentProjects] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboardData = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        projectsData,
        skillsData,
        expData,
        eduData,
        achData,
        msgData,
      ] = await Promise.all([
        getProjects().catch(() => []),
        getSkills().catch(() => []),
        getExperience().catch(() => []),
        getEducation().catch(() => []),
        getAchievements().catch(() => []),
        getContactMessages().catch(() => []),
      ]);

      const unreadCount = Array.isArray(msgData)
        ? msgData.filter((m) => !m?.is_read).length
        : 0;

      setStats({
        projects: Array.isArray(projectsData) ? projectsData.length : 0,
        skills: Array.isArray(skillsData) ? skillsData.length : 0,
        experience: Array.isArray(expData) ? expData.length : 0,
        achievements: Array.isArray(achData) ? achData.length : 0,
        unreadMessages: unreadCount,
        totalMessages: Array.isArray(msgData) ? msgData.length : 0,
      });

      setRecentProjects(Array.isArray(projectsData) ? projectsData.slice(0, 4) : []);
      setRecentMessages(Array.isArray(msgData) ? msgData.slice(0, 4) : []);
    } catch (err) {
      console.error("Dashboard overview fetch error:", err);
      setError("Unable to load overview stats.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (loading) return <Loading type="default" count={4} />;
  if (error) return <ErrorState message={error} onRetry={loadDashboardData} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard Overview</h1>
          <p className="admin-page-subtitle">Welcome back to your portfolio control center</p>
        </div>

        <Link to="/admin-dashboard/projects/new" className="btn btn-primary">
          <Plus size={18} />
          <span>Add Project</span>
        </Link>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-cards-grid">
        <div className="stat-card">
          <div className="stat-card-icon stat-icon--indigo">
            <FolderGit2 size={24} />
          </div>
          <div className="stat-card-content">
            <span className="stat-label">Total Projects</span>
            <span className="stat-value">{stats.projects}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon--cyan">
            <Wrench size={24} />
          </div>
          <div className="stat-card-content">
            <span className="stat-label">Total Skills</span>
            <span className="stat-value">{stats.skills}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon--emerald">
            <Briefcase size={24} />
          </div>
          <div className="stat-card-content">
            <span className="stat-label">Experience Records</span>
            <span className="stat-value">{stats.experience}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon--amber">
            <Trophy size={24} />
          </div>
          <div className="stat-card-content">
            <span className="stat-label">Achievements</span>
            <span className="stat-value">{stats.achievements}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon--rose">
            <Mail size={24} />
          </div>
          <div className="stat-card-content">
            <span className="stat-label">Unread Messages</span>
            <span className="stat-value">{stats.unreadMessages}</span>
          </div>
        </div>
      </div>

      {/* Overview Sections */}
      <div className="dashboard-overview-grid">
        {/* Recent Projects Card */}
        <div className="admin-content-card">
          <div className="card-header-flex">
            <h3>Recent Projects</h3>
            <Link to="/admin-dashboard/projects" className="card-action-link">
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <p className="text-muted p-4">No projects created yet.</p>
          ) : (
            <div className="overview-list">
              {recentProjects.map((proj) => (
                <div key={proj.id} className="overview-item">
                  <div>
                    <h4 className="overview-item-title">{proj.title}</h4>
                    <p className="overview-item-sub">{proj.short_description}</p>
                  </div>
                  <Link
                    to={`/admin-dashboard/projects/${proj.id}/edit`}
                    className="btn btn-sm btn-outline"
                  >
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Contact Messages */}
        <div className="admin-content-card">
          <div className="card-header-flex">
            <h3>Recent Inquiries</h3>
            <Link to="/admin-dashboard/messages" className="card-action-link">
              <span>View Messages</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="text-muted p-4">No messages received yet.</p>
          ) : (
            <div className="overview-list">
              {recentMessages.map((msg) => (
                <div key={msg.id} className="overview-item">
                  <div>
                    <div className="msg-header-line">
                      <span className="overview-item-title">{msg.name}</span>
                      {!msg.is_read && <span className="status-badge badge-unread">New</span>}
                    </div>
                    <p className="overview-item-sub">{msg.subject}</p>
                  </div>
                  <span className="overview-date">
                    <Clock size={12} />
                    <span>{msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ""}</span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
