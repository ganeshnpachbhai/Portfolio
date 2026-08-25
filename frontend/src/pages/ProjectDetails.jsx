import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject } from "../services/portfolioService";
import { getMediaUrl } from "../utils/media";
import { ArrowLeft, ExternalLink, CheckCircle2, Cpu, FolderGit2 } from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import ScrollReveal from "../components/motion/ScrollReveal";

import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const ProjectDetails = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProject = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProject(slug);
      setProject(data);
    } catch (err) {
      console.error("Project details fetch error:", err);
      setError("Project could not be found.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
      loadProject();
    }
  }, [slug]);

  const imageUrl = project?.image ? getMediaUrl(project.image) : null;

  return (
    <main className="project-details-page">
      <div className="project-details-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          <span>Back to Portfolio</span>
        </Link>

        {loading && <Loading type="project" count={1} />}

        {error && !loading && (
          <ErrorState
            title="Project Not Found"
            message={error}
            onRetry={loadProject}
          />
        )}

        {!loading && !error && project && (
          <ScrollReveal duration={0.3} yOffset={8} className="project-details-content">
            <div className="project-details-hero">
              {imageUrl ? (
                <div className="project-details-image-wrapper">
                  <img
                    src={imageUrl}
                    alt={project.title}
                    className="project-details-image"
                  />
                </div>
              ) : (
                <div className="project-details-placeholder">
                  <FolderGit2 size={64} />
                </div>
              )}

              <div className="project-details-meta">
                {project.featured && (
                  <span className="project-card__featured-badge mb-2">Featured Project</span>
                )}
                <h1 className="project-details-title">{project.title}</h1>
                <p className="project-details-short-desc">{project.short_description}</p>

                <div className="project-details-ctas">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      <GithubIcon size={18} />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="project-details-body">
              {project.description && (
                <section className="project-details-section">
                  <h2>Project Overview</h2>
                  <div className="project-overview-text">
                    <p>{project.description}</p>
                  </div>
                </section>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <section className="project-details-section">
                  <h2>
                    <Cpu size={20} className="accent-icon inline-icon" />
                    <span>Technologies Used</span>
                  </h2>
                  <div className="tech-tags-list large-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {project.features && project.features.length > 0 && (
                <section className="project-details-section">
                  <h2>
                    <CheckCircle2 size={20} className="accent-icon inline-icon" />
                    <span>Key Features</span>
                  </h2>
                  <ul className="features-list">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="feature-item">
                        <CheckCircle2 size={16} className="feature-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </ScrollReveal>
        )}
      </div>
    </main>
  );
};

export default ProjectDetails;