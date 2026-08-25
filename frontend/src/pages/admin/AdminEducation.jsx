import React, { useState, useEffect } from "react";
import {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Plus, Edit2, Trash2, X, Save, Loader2, Award } from "lucide-react";

const AdminEducation = () => {
  const [educationList, setEducationList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formSaving, setFormSaving] = useState(false);

  const [formData, setFormData] = useState({
    institution: "",
    degree: "",
    field_of_study: "",
    start_date: "",
    end_date: "",
    score: "",
    description: "",
    order: 0,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadEducation = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getEducation();
      setEducationList(data || []);
    } catch (err) {
      console.error("Education load error:", err);
      setError("Failed to load education records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEducation();
  }, []);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      institution: "",
      degree: "",
      field_of_study: "",
      start_date: "",
      end_date: "",
      score: "",
      description: "",
      order: educationList.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      institution: item.institution || "",
      degree: item.degree || "",
      field_of_study: item.field_of_study || "",
      start_date: item.start_date || "",
      end_date: item.end_date || "",
      score: item.score || "",
      description: item.description || "",
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.institution.trim() || !formData.degree.trim()) {
      showError("Institution and degree are required.");
      return;
    }

    setFormSaving(true);

    const payload = {
      ...formData,
      start_date: formData.start_date ? formData.start_date : null,
      end_date: formData.end_date ? formData.end_date : null,
    };

    try {
      if (editingItem) {
        await updateEducation(editingItem.id, payload);
        showSuccess("Education record updated successfully!");
      } else {
        await createEducation(payload);
        showSuccess("Education record created successfully!");
      }

      setModalOpen(false);
      loadEducation();
    } catch (err) {
      console.error("Education save error:", err);
      showError("Failed to save education record.");
    } finally {
      setFormSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setDeleting(true);
    try {
      await deleteEducation(itemToDelete.id);
      showSuccess(`Education record deleted.`);
      setDeleteDialogOpen(false);
      setItemToDelete(null);
      loadEducation();
    } catch (err) {
      console.error("Education delete error:", err);
      showError("Failed to delete education record.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="experience" count={2} />;
  if (error) return <ErrorState message={error} onRetry={loadEducation} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Education Records</h1>
          <p className="admin-page-subtitle">Manage academic degrees, institutions, and CGPA/percentage scores</p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          <span>Add Education</span>
        </button>
      </div>

      <div className="admin-content-card">
        {educationList.length === 0 ? (
          <div className="empty-state">
            <p>No education records found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Degree</th>
                  <th>Institution</th>
                  <th>Field of Study</th>
                  <th>Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {educationList.map((edu) => (
                  <tr key={edu.id}>
                    <td className="font-semibold">{edu.degree}</td>
                    <td>{edu.institution}</td>
                    <td>{edu.field_of_study || "—"}</td>
                    <td>
                      {edu.score ? (
                        <span className="education-score-badge">
                          <Award size={12} />
                          <span>{edu.score}</span>
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleOpenEdit(edu)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => {
                            setItemToDelete(edu);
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

      {/* Add / Edit Education Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>{editingItem ? "Edit Education" : "Add Education"}</h3>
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
                <label htmlFor="edu-degree">Degree / Certification *</label>
                <input
                  id="edu-degree"
                  type="text"
                  value={formData.degree}
                  onChange={(e) =>
                    setFormData({ ...formData, degree: e.target.value })
                  }
                  placeholder="e.g. B.Tech in Information Technology"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edu-inst">Institution *</label>
                <input
                  id="edu-inst"
                  type="text"
                  value={formData.institution}
                  onChange={(e) =>
                    setFormData({ ...formData, institution: e.target.value })
                  }
                  placeholder="e.g. Dr. Babasaheb Ambedkar Technological University"
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="edu-field">Field of Study</label>
                  <input
                    id="edu-field"
                    type="text"
                    value={formData.field_of_study}
                    onChange={(e) =>
                      setFormData({ ...formData, field_of_study: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edu-score">Score / Grade</label>
                  <input
                    id="edu-score"
                    type="text"
                    value={formData.score}
                    onChange={(e) =>
                      setFormData({ ...formData, score: e.target.value })
                    }
                    placeholder="e.g. SGPA: 7.2 or Percentage: 71.33%"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="edu-start">Start Date</label>
                  <input
                    id="edu-start"
                    type="date"
                    value={formData.start_date}
                    onChange={(e) =>
                      setFormData({ ...formData, start_date: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edu-end">End Date</label>
                  <input
                    id="edu-end"
                    type="date"
                    value={formData.end_date}
                    onChange={(e) =>
                      setFormData({ ...formData, end_date: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edu-desc">Description</label>
                <textarea
                  id="edu-desc"
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="edu-order">Display Order</label>
                <input
                  id="edu-order"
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
                      <span>{editingItem ? "Update Education" : "Create Education"}</span>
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
        title="Delete Education Record?"
        message={`Are you sure you want to delete "${itemToDelete?.degree}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminEducation;
