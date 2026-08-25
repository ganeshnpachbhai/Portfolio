import React, { useState, useEffect } from "react";
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Plus, Edit2, Trash2, X, Save, Loader2, Trophy, Presentation, Award, Code, Star } from "lucide-react";

const ICON_OPTIONS = [
  { id: "code", label: "Code (Technical Roles)", icon: Code },
  { id: "trophy", label: "Trophy (Hackathons / Contests)", icon: Trophy },
  { id: "presentation", label: "Presentation (Paper / Demos)", icon: Presentation },
  { id: "award", label: "Award (Runner Up / Honors)", icon: Award },
  { id: "star", label: "Star (General Recognition)", icon: Star },
];

const AdminAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formSaving, setFormSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    description: "",
    date: "",
    icon: "code",
    order: 0,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadAchievements = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAchievements();
      setAchievements(data || []);
    } catch (err) {
      console.error("Achievements load error:", err);
      setError("Failed to load achievements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAchievements();
  }, []);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      title: "",
      organization: "",
      description: "",
      date: "",
      icon: "code",
      order: achievements.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || "",
      organization: item.organization || "",
      description: item.description || "",
      date: item.date || "",
      icon: item.icon || "code",
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.organization.trim()) {
      showError("Title and organization are required.");
      return;
    }

    setFormSaving(true);

    const payload = {
      ...formData,
      date: formData.date ? formData.date : null,
    };

    try {
      if (editingItem) {
        await updateAchievement(editingItem.id, payload);
        showSuccess("Achievement updated successfully!");
      } else {
        await createAchievement(payload);
        showSuccess("Achievement created successfully!");
      }

      setModalOpen(false);
      loadAchievements();
    } catch (err) {
      console.error("Achievement save error:", err);
      showError("Failed to save achievement.");
    } finally {
      setFormSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setDeleting(true);
    try {
      await deleteAchievement(itemToDelete.id);
      showSuccess(`Achievement deleted.`);
      setDeleteDialogOpen(false);
      setItemToDelete(null);
      loadAchievements();
    } catch (err) {
      console.error("Achievement delete error:", err);
      showError("Failed to delete achievement.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="default" count={3} />;
  if (error) return <ErrorState message={error} onRetry={loadAchievements} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Achievements & Honors</h1>
          <p className="admin-page-subtitle">Manage leadership roles, paper presentations, and hackathon awards</p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          <span>Add Achievement</span>
        </button>
      </div>

      <div className="admin-content-card">
        {achievements.length === 0 ? (
          <div className="empty-state">
            <p>No achievements found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Icon</th>
                  <th>Title</th>
                  <th>Organization</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {achievements.map((ach) => (
                  <tr key={ach.id}>
                    <td>
                      <span className="skill-card__icon">
                        <Code size={18} />
                      </span>
                    </td>
                    <td className="font-semibold">{ach.title}</td>
                    <td>{ach.organization}</td>
                    <td>{ach.date || "—"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleOpenEdit(ach)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => {
                            setItemToDelete(ach);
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

      {/* Add / Edit Achievement Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>{editingItem ? "Edit Achievement" : "Add Achievement"}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="modal-body">
              <div className="form-group">
                <label htmlFor="ach-title">Title / Role *</label>
                <input
                  id="ach-title"
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g. Technical Head — College Forum [TechnorIThm]"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="ach-org">Organization / Event *</label>
                <input
                  id="ach-org"
                  type="text"
                  value={formData.organization}
                  onChange={(e) =>
                    setFormData({ ...formData, organization: e.target.value })
                  }
                  placeholder="e.g. TechnorIThm Forum"
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="ach-icon">Display Icon *</label>
                  <select
                    id="ach-icon"
                    value={formData.icon}
                    onChange={(e) =>
                      setFormData({ ...formData, icon: e.target.value })
                    }
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="ach-date">Achievement Date</label>
                  <input
                    id="ach-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="ach-desc">Description</label>
                <textarea
                  id="ach-desc"
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="ach-order">Display Order</label>
                <input
                  id="ach-order"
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
                      <span>{editingItem ? "Update Achievement" : "Create Achievement"}</span>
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
        title="Delete Achievement?"
        message={`Are you sure you want to delete "${itemToDelete?.title}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminAchievements;
