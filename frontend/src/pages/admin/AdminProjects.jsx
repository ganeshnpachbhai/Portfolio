import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { getProjects, deleteProject } from "../../services/portfolioService";
import { getMediaUrl } from "../../utils/media";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Plus, Edit2, Trash2, Search, Star, ExternalLink, FolderGit2 } from "lucide-react";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadProjects = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProjects();
      setProjects(data || []);
    } catch (err) {
      console.error("Projects load error:", err);
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.short_description.toLowerCase().includes(search.toLowerCase())
    );
  }, [projects, search]);

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;
    setDeleting(true);
    try {
      await deleteProject(projectToDelete.id);
      showSuccess(`Project "${projectToDelete.title}" deleted.`);
      setDeleteDialogOpen(false);
      setProjectToDelete(null);
      loadProjects();
    } catch (err) {
      console.error("Project delete error:", err);
      showError("Failed to delete project.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="project" count={3} />;
  if (error) return <ErrorState message={error} onRetry={loadProjects} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Project Management</h1>
          <p className="admin-page-subtitle">Manage portfolio projects, image uploads, technologies, and features</p>
        </div>

        <Link to="/admin-dashboard/projects/new" className="btn btn-primary">
          <Plus size={18} />
          <span>Add Project</span>
        </Link>
      </div>

      <div className="admin-content-card">
        <div className="table-controls">
          <div className="table-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search projects by title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Featured</th>
                  <th>Technologies</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((proj) => {
                  const imgUrl = proj.image ? getMediaUrl(proj.image) : null;
                  return (
                    <tr key={proj.id}>
                      <td>
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={proj.title}
                            className="table-thumb-image"
                          />
                        ) : (
                          <div className="table-thumb-placeholder">
                            <FolderGit2 size={20} />
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="table-title-cell">
                          <span className="font-semibold">{proj.title}</span>
                          <span className="text-muted text-xs">{proj.slug}</span>
                        </div>
                      </td>
                      <td>
                        {proj.featured ? (
                          <span className="status-badge badge-featured">
                            <Star size={12} fill="currentColor" />
                            <span>Featured</span>
                          </span>
                        ) : (
                          <span className="text-muted text-xs">Standard</span>
                        )}
                      </td>
                      <td>
                        <div className="tech-tags-list">
                          {proj.technologies?.slice(0, 3).map((t) => (
                            <span key={t} className="tech-tag">
                              {t}
                            </span>
                          ))}
                          {proj.technologies?.length > 3 && (
                            <span className="tech-tag">
                              +{proj.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Link
                            to={`/projects/${proj.slug}`}
                            target="_blank"
                            className="btn-icon"
                            title="View Public Details"
                          >
                            <ExternalLink size={16} />
                          </Link>
                          <Link
                            to={`/admin-dashboard/projects/${proj.id}/edit`}
                            className="btn-icon"
                            title="Edit Project"
                          >
                            <Edit2 size={16} />
                          </Link>
                          <button
                            type="button"
                            className="btn-icon btn-icon-danger"
                            onClick={() => {
                              setProjectToDelete(proj);
                              setDeleteDialogOpen(true);
                            }}
                            title="Delete Project"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Delete Project?"
        message={`Are you sure you want to delete "${projectToDelete?.title}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminProjects;
