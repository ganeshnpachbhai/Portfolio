import React, { useState, useMemo } from "react";
import { getSkills } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import SkillCard from "../components/SkillCard";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const CATEGORIES = [
  { id: "all", label: "All Skills" },
  { id: "language", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" },
];

const Skills = () => {
  const { data: skills, loading, error, refetch } = useFetch(getSkills);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = useMemo(() => {
    if (!skills) return [];
    if (activeCategory === "all") return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <CinematicHeading subtitle="Technical Expertise" title="Skills & Technologies" />

        {loading && <Loading type="skill" count={6} />}

        {error && !loading && (
          <ErrorState
            title="Failed to load Skills"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && skills && skills.length > 0 && (
          <>
            <ScrollReveal delay={0.1}>
              <div className="filter-tabs">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-tab ${activeCategory === cat.id ? "active" : ""}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            {filteredSkills.length === 0 ? (
              <div className="empty-state">
                <p>No skills found under this category.</p>
              </div>
            ) : (
              <StaggerContainer key={activeCategory} className="skills-grid" staggerDelay={0.06}>
                {filteredSkills.map((skill) => (
                  <StaggerItem key={skill.id}>
                    <SkillCard skill={skill} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Skills;