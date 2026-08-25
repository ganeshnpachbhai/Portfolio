import React from "react";

export const ProfileSkeleton = () => (
  <div className="skeleton-wrapper skeleton-profile">
    <div className="skeleton-avatar skeleton-pulse" />
    <div className="skeleton-text-group">
      <div className="skeleton-line skeleton-title skeleton-pulse" />
      <div className="skeleton-line skeleton-subtitle skeleton-pulse" />
      <div className="skeleton-line skeleton-body skeleton-pulse" />
      <div className="skeleton-line skeleton-body short skeleton-pulse" />
    </div>
  </div>
);

export const SkillSkeleton = () => (
  <div className="skeleton-card skeleton-pulse">
    <div className="skeleton-line skeleton-title short" />
    <div className="skeleton-line skeleton-body" />
    <div className="skeleton-bar" />
  </div>
);

export const ProjectSkeleton = () => (
  <div className="skeleton-card skeleton-pulse">
    <div className="skeleton-image" />
    <div className="skeleton-line skeleton-title" />
    <div className="skeleton-line skeleton-body" />
    <div className="skeleton-line skeleton-body short" />
  </div>
);

export const ExperienceSkeleton = () => (
  <div className="skeleton-timeline-item skeleton-pulse">
    <div className="skeleton-dot" />
    <div className="skeleton-card">
      <div className="skeleton-line skeleton-title short" />
      <div className="skeleton-line skeleton-subtitle" />
      <div className="skeleton-line skeleton-body" />
    </div>
  </div>
);

const Loading = ({ type = "default", count = 3 }) => {
  const items = Array.from({ length: count });

  if (type === "profile") return <ProfileSkeleton />;

  return (
    <div className={`skeleton-grid skeleton-grid--${type}`}>
      {items.map((_, i) => (
        <React.Fragment key={i}>
          {type === "skill" && <SkillSkeleton />}
          {type === "project" && <ProjectSkeleton />}
          {type === "experience" && <ExperienceSkeleton />}
          {type === "default" && (
            <div className="skeleton-card skeleton-pulse">
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-body" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Loading;
