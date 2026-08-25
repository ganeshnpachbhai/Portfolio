import React from "react";
import { Link } from "react-router-dom";
import { getMediaUrl } from "../utils/media";
import { ExternalLink, ArrowRight, Star, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import TiltCard from "./motion/TiltCard";
import CardSpotlightReflection from "./motion/CardSpotlightReflection";

const ProjectCard = ({ project }) => {
  const imageUrl = project.image ? getMediaUrl(project.image) : null;

  return (
    <TiltCard className="project-card-wrapper">
      <CardSpotlightReflection>
        <article className="project-card animated-border-hover">
          <div className="project-card__image-container">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={project.title}
                className="project-card__image project-image-parallax"
                loading="lazy"
              />
            ) : (
              <div className="project-card__placeholder">
                <FolderGit2 size={40} className="placeholder-icon" />
              </div>
            )}

            {project.featured && (
              <span className="project-card__featured-badge">
                <Star size={12} fill="currentColor" />
                <span>Featured</span>
              </span>
            )}
          </div>

          <div className="project-card__content">
            <h3 className="project-card__title">{project.title}</h3>

            <p className="project-card__description">{project.short_description}</p>

            {project.technologies && project.technologies.length > 0 && (
              <div className="project-card__technologies">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="project-card__actions">
              <Link
                to={`/projects/${project.slug}`}
                className="btn btn-sm btn-primary project-action-btn"
              >
                <span>View Details</span>
                <ArrowRight size={14} />
              </Link>

              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline project-action-btn"
                  aria-label={`Live demo of ${project.title}`}
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-icon project-action-btn"
                  aria-label={`GitHub source code for ${project.title}`}
                >
                  <GithubIcon size={16} />
                </a>
              )}
            </div>
          </div>
        </article>
      </CardSpotlightReflection>
    </TiltCard>
  );
};

export default ProjectCard;