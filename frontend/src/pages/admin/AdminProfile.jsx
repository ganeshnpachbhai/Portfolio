import React, { useState, useEffect } from "react";
import { getProfile, updateProfile } from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import FileUpload from "../../components/admin/FileUpload";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import { Save, Loader2, UserCheck } from "lucide-react";

const AdminProfile = () => {
  const [profileId, setProfileId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    location: "",
    email: "",
    phone: "",
    bio: "",
    summury: "",
    github_url: "",
    linkedin_url: "",
  });

  const [currentProfileImage, setCurrentProfileImage] = useState(null);
  const [currentResumeFile, setCurrentResumeFile] = useState(null);

  const [newProfileImage, setNewProfileImage] = useState(null);
  const [newResumeFile, setNewResumeFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const { showSuccess, showError } = useToast();

  const loadProfile = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProfile();
      const prof = Array.isArray(data) && data.length > 0 ? data[0] : data;

      if (prof) {
        setProfileId(prof.id);
        setFormData({
          name: prof.name || "",
          title: prof.title || "",
          location: prof.location || "",
          email: prof.email || "",
          phone: prof.phone || "",
          bio: prof.bio || "",
          summury: prof.summury || "",
          github_url: prof.github_url || "",
          linkedin_url: prof.linkedin_url || "",
        });
        setCurrentProfileImage(prof.profile_image);
        setCurrentResumeFile(prof.resume_file);
      }
    } catch (err) {
      console.error("Profile load error:", err);
      setError("Failed to load profile parameters.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profileId) {
      showError("No profile record found to update.");
      return;
    }

    setSaving(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (newProfileImage) {
        data.append("profile_image", newProfileImage);
      }
      if (newResumeFile) {
        data.append("resume_file", newResumeFile);
      }

      const updated = await updateProfile(profileId, data);
      showSuccess("Profile updated successfully!");

      setCurrentProfileImage(updated.profile_image);
      setCurrentResumeFile(updated.resume_file);
      setNewProfileImage(null);
      setNewResumeFile(null);
    } catch (err) {
      console.error("Profile update error:", err);
      showError("Failed to update profile details.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading type="profile" />;
  if (error) return <ErrorState message={error} onRetry={loadProfile} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Profile Management</h1>
          <p className="admin-page-subtitle">Manage personal details, bio, and resume download</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="admin-form-card">
        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="prof-name">Full Name *</label>
            <input
              id="prof-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-title">Professional Title *</label>
            <input
              id="prof-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-location">Location</label>
            <input
              id="prof-location"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Nagpur, India"
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-email">Email Address *</label>
            <input
              id="prof-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-phone">Phone Number</label>
            <input
              id="prof-phone"
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-github">GitHub Profile URL</label>
            <input
              id="prof-github"
              type="url"
              name="github_url"
              value={formData.github_url}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="prof-linkedin">LinkedIn Profile URL</label>
            <input
              id="prof-linkedin"
              type="url"
              name="linkedin_url"
              value={formData.linkedin_url}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="prof-summary">Short Professional Summary</label>
          <textarea
            id="prof-summary"
            name="summury"
            rows={3}
            value={formData.summury}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="prof-bio">Detailed Bio</label>
          <textarea
            id="prof-bio"
            name="bio"
            rows={5}
            value={formData.bio}
            onChange={handleChange}
          />
        </div>

        {/* Media Uploads Grid */}
        <div className="form-grid-2 mt-4">
          <FileUpload
            label="Profile Image"
            currentFile={currentProfileImage}
            accept="image/*"
            type="image"
            onChange={(file) => setNewProfileImage(file)}
          />

          <FileUpload
            label="Resume PDF File"
            currentFile={currentResumeFile}
            accept=".pdf,.doc,.docx"
            type="file"
            onChange={(file) => setNewResumeFile(file)}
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
                <span>Saving Profile...</span>
              </>
            ) : (
              <>
                <Save size={18} />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProfile;
