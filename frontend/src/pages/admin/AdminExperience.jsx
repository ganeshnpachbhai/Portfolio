import React, { useState, useEffect } from "react";
import {
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import TechnologyInput from "../../components/admin/TechnologyInput";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Plus, Edit2, Trash2, X, Save, Loader2, Calendar } from "lucide-react";

const AdminExperience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formSaving, setFormSaving] = useState(false);

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    start_date: "",
    end_date: "",
    description: "",
    technologies: [],
    order: 0,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadExperience = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getExperience();
      setExperiences(data || []);
    } catch (err) {
      console.error("Experience load error:", err);
      setError("Failed to load experience records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExperience();
  }, []);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      technologies: [],
      order: experiences.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      company: item.company || "",
      position: item.position || "",
      start_date: item.start_date || "",
      end_date: item.end_date || "",
      description: item.description || "",
      technologies: Array.isArray(item.technologies) ? item.technologies : [],
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.position.trim() || !formData.start_date) {
      showError("Company, position, and start date are required.");
      return;
    }

    setFormSaving(true);

    const payload = {
      ...formData,
      end_date: formData.end_date ? formData.end_date : null,
    };

    try {
      if (editingItem) {
        await updateExperience(editingItem.id, payload);
        showSuccess("Experience updated successfully!");
      } else {
        await createExperience(payload);
        showSuccess("Experience created successfully!");
      }

      setModalOpen(false);
      loadExperience();
    } catch (err) {
      console.error("Experience save error:", err);
      showError("Failed to save experience record.");
    } finally {
      setFormSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setDeleting(true);
    try {
      await deleteExperience(itemToDelete.id);
      showSuccess(`Experience record deleted.`);
      setDeleteDialogOpen(false);
      setItemToDelete(null);
      loadExperience();
    } catch (err) {
      console.error("Experience delete error:", err);
      showError("Failed to delete experience.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="experience" count={2} />;
  if (error) return <ErrorState message={error} onRetry={loadExperience} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Work Experience</h1>
          <p className="admin-page-subtitle">Manage career internships, employment history, and technical achievements</p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          <span>Add Experience</span>
        </button>
      </div>

      <div className="admin-content-card">
        {experiences.length === 0 ? (
          <div className="empty-state">
            <p>No work experience records found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Position</th>
                  <th>Company</th>
                  <th>Duration</th>
                  <th>Technologies</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {experiences.map((exp) => (
                  <tr key={exp.id}>
                    <td className="font-semibold">{exp.position}</td>
                    <td>{exp.company}</td>
                    <td>
                      <span className="timeline-card__date">
                        <Calendar size={13} />
                        <span>
                          {exp.start_date} — {exp.end_date || "Present"}
                        </span>
                      </span>
                    </td>
                    <td>
                      <div className="tech-tags-list">
                        {exp.technologies?.slice(0, 3).map((t) => (
                          <span key={t} className="tech-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleOpenEdit(exp)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => {
                            setItemToDelete(exp);
                            setDeleteDialogOpen(true);
                          }}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Experience Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>{editingItem ? "Edit Experience" : "Add Experience"}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="modal-body">
              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="exp-company">Company Name *</label>
                  <input
                    id="exp-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="exp-position">Job Position / Title *</label>
                  <input
                    id="exp-position"
                    type="text"
                    value={formData.position}
                    onChange={(e) =>
                      setFormData({ ...formData, position: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="exp-start">Start Date *</label>
                  <input
                    id="exp-start"
                    type="date"
                    value={formData.start_date}
                    onChange={(e) =>
                      setFormData({ ...formData, start_date: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="exp-end">End Date (Leave blank if Present)</label>
                  <input
                    id="exp-end"
                    type="date"
                    value={formData.end_date}
                    onChange={(e) =>
                      setFormData({ ...formData, end_date: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="exp-desc">Description</label>
                <textarea
                  id="exp-desc"
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Technologies Used</label>
                <TechnologyInput
                  value={formData.technologies}
                  onChange={(techs) =>
                    setFormData({ ...formData, technologies: techs })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="exp-order">Display Order</label>
                <input
                  id="exp-order"
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      order: parseInt(e.target.value, 10) || 0,
                    })
                  }
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={formSaving}
                >
                  {formSaving ? (
                    <>
                      <Loader2 size={16} className="spinner" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      <span>{editingItem ? "Update Experience" : "Create Experience"}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Delete Experience Record?"
        message={`Are you sure you want to delete experience at "${itemToDelete?.company}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminExperience;
