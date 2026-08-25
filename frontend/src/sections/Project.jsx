import React, { useState, useMemo } from "react";
import { getProjects } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import ProjectCard from "../components/ProjectCard";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const Projects = () => {
  const { data: projects, loading, error, refetch } = useFetch(getProjects);
  const [selectedTech, setSelectedTech] = useState("All");

  const availableTechnologies = useMemo(() => {
    if (!projects) return ["All"];
    const techSet = new Set();
    projects.forEach((proj) => {
      if (Array.isArray(proj.technologies)) {
        proj.technologies.forEach((t) => techSet.add(t));
      }
    });
    return ["All", ...Array.from(techSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    if (selectedTech === "All") return projects;
    return projects.filter(
      (p) => Array.isArray(p.technologies) && p.technologies.includes(selectedTech)
    );
  }, [projects, selectedTech]);

  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <CinematicHeading subtitle="Featured Work" title="Projects" />

        {loading && <Loading type="project" count={3} />}

        {error && !loading && (
          <ErrorState
            title="Failed to load Projects"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && projects && projects.length > 0 && (
          <>
            {availableTechnologies.length > 1 && (
              <ScrollReveal delay={0.1}>
                <div className="filter-tabs tech-filter-tabs">
                  {availableTechnologies.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      className={`filter-tab ${selectedTech === tech ? "active" : ""}`}
                      onClick={() => setSelectedTech(tech)}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {filteredProjects.length === 0 ? (
              <div className="empty-state">
                <p>No projects match the selected technology filter.</p>
              </div>
            ) : (
              <StaggerContainer key={selectedTech} className="projects-grid" staggerDelay={0.08}>
                {filteredProjects.map((project) => (
                  <StaggerItem key={project.id}>
                    <ProjectCard project={project} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </>
        )}

        {!loading && !error && (!projects || projects.length === 0) && (
          <div className="empty-state">
            <p>No projects available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;