import React, { useState, useEffect, useMemo } from "react";
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import TechnologyInput from "../../components/admin/TechnologyInput";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Plus, Edit2, Trash2, Search, X, Save, Loader2 } from "lucide-react";

const CATEGORY_OPTIONS = [
  { id: "language", label: "Programming Language" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" },
];

const LEVEL_OPTIONS = [
  { id: "Advanced", label: "Advanced" },
  { id: "Intermediate", label: "Intermediate" },
  { id: "Working Knowledge", label: "Working Knowledge" },
  { id: "Familiar", label: "Familiar" },
];

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formSaving, setFormSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    category: "language",
    description: "",
    icon: "code",
    proficiency: 80,
    level: "Advanced",
    technologies: [],
    order: 0,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [skillToDelete, setSkillToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadSkills = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getSkills();
      setSkills(data || []);
    } catch (err) {
      console.error("Skills load error:", err);
      setError("Failed to load skills.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const filteredSkills = useMemo(() => {
    return skills.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [skills, search]);

  const handleOpenAdd = () => {
    setEditingSkill(null);
    setFormData({
      name: "",
      category: "language",
      description: "",
      icon: "code",
      proficiency: 80,
      level: "Advanced",
      technologies: [],
      order: skills.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name || "",
      category: skill.category || "language",
      description: skill.description || "",
      icon: skill.icon || "code",
      proficiency: skill.proficiency ?? 80,
      level: skill.level || "Advanced",
      technologies: Array.isArray(skill.technologies) ? skill.technologies : [],
      order: skill.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showError("Skill name is required.");
      return;
    }

    setFormSaving(true);

    try {
      if (editingSkill) {
        await updateSkill(editingSkill.id, formData);
        showSuccess("Skill updated successfully!");
      } else {
        await createSkill(formData);
        showSuccess("Skill created successfully!");
      }

      setModalOpen(false);
      loadSkills();
    } catch (err) {
      console.error("Skill save error:", err);
      showError("Failed to save skill.");
    } finally {
      setFormSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!skillToDelete) return;
    setDeleting(true);
    try {
      await deleteSkill(skillToDelete.id);
      showSuccess(`Skill "${skillToDelete.name}" deleted.`);
      setDeleteDialogOpen(false);
      setSkillToDelete(null);
      loadSkills();
    } catch (err) {
      console.error("Skill delete error:", err);
      showError("Failed to delete skill.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="skill" count={4} />;
  if (error) return <ErrorState message={error} onRetry={loadSkills} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Skill Management</h1>
          <p className="admin-page-subtitle">Manage technical skills, categories, proficiency levels, and key technologies</p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          <span>Add Skill</span>
        </button>
      </div>

      <div className="admin-content-card">
        <div className="table-controls">
          <div className="table-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search skills by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredSkills.length === 0 ? (
          <div className="empty-state">
            <p>No skills found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Skill Level</th>
                  <th>Key Tech</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSkills.map((skill) => (
                  <tr key={skill.id}>
                    <td>{skill.order}</td>
                    <td className="font-semibold">{skill.name}</td>
                    <td>
                      <span className={`skill-category-badge skill-category--${skill.category}`}>
                        {skill.category}
                      </span>
                    </td>
                    <td>
                      <span className="proficiency-level-tag">{skill.level || "Advanced"}</span>
                    </td>
                    <td>
                      <span className="text-xs text-muted">
                        {Array.isArray(skill.technologies) && skill.technologies.length > 0
                          ? skill.technologies.join(" • ")
                          : "Default"}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleOpenEdit(skill)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => {
                            setSkillToDelete(skill);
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

      {/* Add / Edit Skill Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>{editingSkill ? "Edit Skill" : "Add New Skill"}</h3>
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
                <label htmlFor="skill-name">Skill Name *</label>
                <input
                  id="skill-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="skill-category">Category *</label>
                  <select
                    id="skill-category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="skill-level">Skill Level *</label>
                  <select
                    id="skill-level"
                    value={formData.level}
                    onChange={(e) =>
                      setFormData({ ...formData, level: e.target.value })
                    }
                  >
                    {LEVEL_OPTIONS.map((lvl) => (
                      <option key={lvl.id} value={lvl.id}>
                        {lvl.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="skill-desc">Description</label>
                <textarea
                  id="skill-desc"
                  rows={2}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Short practical description (max 2-3 lines)"
                />
              </div>

              <div className="form-group">
                <label>Key Technologies / Concepts (Evidence)</label>
                <TechnologyInput
                  value={formData.technologies}
                  onChange={(techs) => setFormData({ ...formData, technologies: techs })}
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="skill-prof">Internal Scale ({formData.proficiency}%)</label>
                  <input
                    id="skill-prof"
                    type="range"
                    min="0"
                    max="100"
                    value={formData.proficiency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        proficiency: parseInt(e.target.value, 10),
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="skill-order">Display Order</label>
                  <input
                    id="skill-order"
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
                      <span>{editingSkill ? "Update Skill" : "Create Skill"}</span>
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
        title="Delete Skill?"
        message={`Are you sure you want to delete "${skillToDelete?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminSkills;
