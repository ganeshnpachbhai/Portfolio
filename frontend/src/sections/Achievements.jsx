import React from "react";
import { getAchievements } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import AchievementCard from "../components/AchievementCard";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const Achievements = () => {
  const { data: achievements, loading, error, refetch } = useFetch(getAchievements);

  return (
    <section id="achievements" className="section achievements-section">
      <div className="section-container">
        <CinematicHeading subtitle="Honors & Roles" title="Achievements" />

        {loading && <Loading type="default" count={4} />}

        {error && !loading && (
          <ErrorState
            title="Failed to load Achievements"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && (!achievements || achievements.length === 0) && (
          <div className="empty-state">
            <p>No achievements available at the moment.</p>
          </div>
        )}

        {!loading && !error && achievements && achievements.length > 0 && (
          <StaggerContainer className="achievements-grid" staggerDelay={0.08}>
            {achievements.map((achievement) => (
              <StaggerItem key={achievement.id}>
                <AchievementCard achievement={achievement} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
};

export default Achievements;
