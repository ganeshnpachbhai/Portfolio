import React from "react";
import { Briefcase, Calendar } from "lucide-react";

const ExperienceItem = ({ item }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? dateStr
      : date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const startDateFormatted = formatDate(item.start_date);
  const endDateFormatted = formatDate(item.end_date);

  const dateDisplay = `${startDateFormatted || ""} — ${
    endDateFormatted || "Present"
  }`;

  return (
    <article className="timeline-card experience-card">
      <div className="timeline-card__icon-badge">
        <Briefcase size={20} />
      </div>

      <div className="timeline-card__content">
        <div className="timeline-card__header">
          <div>
            <h3 className="timeline-card__title">{item.position}</h3>
            <p className="timeline-card__company">{item.company}</p>
          </div>

          <span className="timeline-card__date">
            <Calendar size={14} />
            <span>{dateDisplay}</span>
          </span>
        </div>

        {item.description && (
          <p className="timeline-card__description">{item.description}</p>
        )}

        {item.technologies && item.technologies.length > 0 && (
          <div className="tech-tags-list">
            {item.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ExperienceItem;
