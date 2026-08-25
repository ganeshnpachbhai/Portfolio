import React from "react";
import { GraduationCap, Calendar, Award } from "lucide-react";

const EducationItem = ({ item }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? dateStr
      : date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const startDateFormatted = formatDate(item.start_date);
  const endDateFormatted = formatDate(item.end_date);

  const dateDisplay =
    startDateFormatted || endDateFormatted
      ? `${startDateFormatted || ""} ${startDateFormatted && endDateFormatted ? "—" : ""} ${endDateFormatted || "Present"}`.trim()
      : null;

  return (
    <article className="timeline-card education-card">
      <div className="timeline-card__icon-badge">
        <GraduationCap size={20} />
      </div>

      <div className="timeline-card__content">
        <div className="timeline-card__header">
          <div>
            <h3 className="timeline-card__title">{item.degree}</h3>
            <p className="timeline-card__institution">{item.institution}</p>
          </div>

          {item.score && (
            <span className="education-score-badge">
              <Award size={14} />
              <span>{item.score}</span>
            </span>
          )}
        </div>

        {(item.field_of_study || dateDisplay) && (
          <div className="timeline-card__meta">
            {item.field_of_study && (
              <span className="timeline-card__field">
                Field: {item.field_of_study}
              </span>
            )}

            {dateDisplay && (
              <span className="timeline-card__date">
                <Calendar size={14} />
                <span>{dateDisplay}</span>
              </span>
            )}
          </div>
        )}

        {item.description && (
          <p className="timeline-card__description">{item.description}</p>
        )}
      </div>
    </article>
  );
};

export default EducationItem;
