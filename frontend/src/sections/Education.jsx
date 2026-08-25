import React from "react";
import { getEducation } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import EducationItem from "../components/EducationItem";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const Education = () => {
  const { data: education, loading, error, refetch } = useFetch(getEducation);
  const [timelineRef, isIntersecting] = useIntersectionObserver({ triggerOnce: true });

  return (
    <section id="education" className="section education-section">
      <div className="section-container">
        <CinematicHeading subtitle="Academic Background" title="Education" />

        {loading && <Loading type="experience" count={2} />}

        {error && !loading && (
          <ErrorState
            title="Failed to load Education"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && (!education || education.length === 0) && (
          <div className="empty-state">
            <p>No education records available at the moment.</p>
          </div>
        )}

        {!loading && !error && education && education.length > 0 && (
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
              {education.map((item) => (
                <StaggerItem key={item.id}>
                  <EducationItem item={item} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;
