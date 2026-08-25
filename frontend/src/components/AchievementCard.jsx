import React from "react";
import { Trophy, Presentation, Award, Code, Star } from "lucide-react";
import CardSpotlightReflection from "./motion/CardSpotlightReflection";

const ICON_MAP = {
  trophy: Trophy,
  presentation: Presentation,
  award: Award,
  code: Code,
  star: Star,
};

const AchievementCard = ({ achievement }) => {
  const IconComponent =
    ICON_MAP[achievement.icon?.toLowerCase()] || Award;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? dateStr
      : date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const formattedDate = formatDate(achievement.date);

  return (
    <CardSpotlightReflection>
      <article className="achievement-card animated-border-hover">
        <div className="achievement-card__header">
          <div className="achievement-card__icon">
            <IconComponent size={24} />
          </div>
          {formattedDate && (
            <span className="achievement-card__date">{formattedDate}</span>
          )}
        </div>

        <h3 className="achievement-card__title">{achievement.title}</h3>

        {achievement.organization && (
          <p className="achievement-card__org">{achievement.organization}</p>
        )}

        {achievement.description && (
          <p className="achievement-card__description">{achievement.description}</p>
        )}
      </article>
    </CardSpotlightReflection>
  );
};

export default AchievementCard;
