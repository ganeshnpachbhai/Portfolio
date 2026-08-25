import React from "react";
import { getExperience } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import ExperienceItem from "../components/ExperienceItem";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const Experience = () => {
  const { data: experienceList, loading, error, refetch } = useFetch(getExperience);
  const [timelineRef, isIntersecting] = useIntersectionObserver({ triggerOnce: true });

  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">
        <CinematicHeading subtitle="Career Journey" title="Work Experience" />

        {loading && <Loading type="experience" count={2} />}

        {error && !loading && (
          <ErrorState
            title="Failed to load Experience"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && (!experienceList || experienceList.length === 0) && (
          <div className="empty-state">
            <p>No work experience recorded at the moment.</p>
          </div>
        )}

        {!loading && !error && experienceList && experienceList.length > 0 && (
          <div ref={timelineRef} className="timeline-container">
            <div
              className="timeline-line timeline-draw-line"
              style={{
                transform: isIntersecting ? "scaleY(1)" : "scaleY(0)",
                transformOrigin: "top center",
                transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
            <StaggerContainer className="timeline-list" staggerDelay={0.12}>
              {experienceList.map((item) => (
                <StaggerItem key={item.id}>
                  <ExperienceItem item={item} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
