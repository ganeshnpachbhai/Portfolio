import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getProject, createProject, updateProject } from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import TechnologyInput from "../../components/admin/TechnologyInput";
import FeatureInput from "../../components/admin/FeatureInput";
import FileUpload from "../../components/admin/FileUpload";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

const AdminProjectForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    short_description: "",
    description: "",
    technologies: [],
    features: [],
    github_url: "",
    live_url: "",
    featured: false,
    order: 0,
  });

  const [currentImage, setCurrentImage] = useState(null);
  const [newImageFile, setNewImageFile] = useState(null);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const loadProjectData = async () => {
    if (!isEditing) return;
    setLoading(true);
    setError("");

    try {
      const data = await getProject(id);
      if (data) {
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          short_description: data.short_description || "",
          description: data.description || "",
          technologies: Array.isArray(data.technologies) ? data.technologies : [],
          features: Array.isArray(data.features) ? data.features : [],
          github_url: data.github_url || "",
          live_url: data.live_url || "",
          featured: Boolean(data.featured),
          order: data.order ?? 0,
        });
        setCurrentImage(data.image);
      }
    } catch (err) {
      console.error("Project fetch error:", err);
      setError("Project could not be found.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjectData();
  }, [id]);

  const slugify = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title: val,
      // Auto-generate slug if not manually editing or editing a new project
      slug: !isEditing || !prev.slug ? slugify(val) : prev.slug,
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showError("Project title is required.");
      return;
    }
    if (!formData.slug.trim()) {
      showError("Project slug is required.");
      return;
    }

    setSaving(true);

    try {
      const data = new FormData();
      data.append("title", formData.title.trim());
      data.append("slug", formData.slug.trim());
      data.append("short_description", formData.short_description.trim());
      data.append("description", formData.description.trim());
      data.append("technologies", JSON.stringify(formData.technologies));
      data.append("features", JSON.stringify(formData.features));
      data.append("github_url", formData.github_url.trim());
      data.append("live_url", formData.live_url.trim());
      data.append("featured", formData.featured ? "true" : "false");
      data.append("order", formData.order);

      if (newImageFile) {
        data.append("image", newImageFile);
      }

      if (isEditing) {
        await updateProject(id, data);
        showSuccess("Project updated successfully!");
      } else {
        await createProject(data);
        showSuccess("Project created successfully!");
      }

      navigate("/admin-dashboard/projects");
    } catch (err) {
      console.error("Project submit error:", err);
      const msg = err.response?.data?.slug
        ? "Slug already exists. Please choose a unique slug."
        : "Failed to save project.";
      showError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading type="project" count={1} />;
  if (error) return <ErrorState message={error} onRetry={loadProjectData} />;

  return (
    <div className="admin-page-container">
      <Link to="/admin-dashboard/projects" className="back-link mb-4">
        <ArrowLeft size={18} />
        <span>Back to Projects List</span>
      </Link>

      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">
            {isEditing ? "Edit Project" : "Add New Project"}
          </h1>
          <p className="admin-page-subtitle">Configure project details, media, and features</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="admin-form-card">
        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="proj-title">Project Title *</label>
            <input
              id="proj-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleTitleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-slug">URL Slug *</label>
            <input
              id="proj-slug"
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="proj-short">Short Description *</label>
          <input
            id="proj-short"
            type="text"
            name="short_description"
            value={formData.short_description}
            onChange={handleChange}
            placeholder="Brief summary displayed on project card"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="proj-desc">Full Project Overview</label>
          <textarea
            id="proj-desc"
            name="description"
            rows={5}
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed project description..."
          />
        </div>

        <div className="form-group">
          <label>Technologies Used</label>
          <TechnologyInput
            value={formData.technologies}
            onChange={(techs) =>
              setFormData((prev) => ({ ...prev, technologies: techs }))
            }
          />
        </div>

        <div className="form-group">
          <label>Key Features List</label>
          <FeatureInput
            value={formData.features}
            onChange={(feats) =>
              setFormData((prev) => ({ ...prev, features: feats }))
            }
          />
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="proj-github">GitHub Repository URL</label>
            <input
              id="proj-github"
              type="url"
              name="github_url"
              value={formData.github_url}
              onChange={handleChange}
              placeholder="https://github.com/..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-live">Live Demo URL</label>
            <input
              id="proj-live"
              type="url"
              name="live_url"
              value={formData.live_url}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group checkbox-form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
              />
              <span>Mark as Featured Project</span>
            </label>
          </div>

          <div className="form-group">
            <label htmlFor="proj-order">Display Order</label>
            <input
              id="proj-order"
              type="number"
              name="order"
              value={formData.order}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-4">
          <FileUpload
            label="Project Image Preview"
            currentFile={currentImage}
            accept="image/*"
            type="image"
            onChange={(file) => setNewImageFile(file)}
          />
        </div>

        <div className="form-actions mt-6">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <Loader2 size={18} className="spinner" />
                <span>Saving Project...</span>
              </>
            ) : (
              <>
                <Save size={18} />
                <span>{isEditing ? "Update Project" : "Create Project"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProjectForm;
