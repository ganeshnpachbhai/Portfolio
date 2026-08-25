import React from "react";
import { Code, Server, Database, Layout, Palette, Cpu, Globe, GitBranch, Terminal } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import CardSpotlightReflection from "./motion/CardSpotlightReflection";

const ICON_MAP = {
  python: Terminal,
  code: Code,
  database: Database,
  layout: Layout,
  palette: Palette,
  server: Server,
  cpu: Cpu,
  globe: Globe,
  "git-branch": GitBranch,
};

const CATEGORY_LABELS = {
  language: "Language",
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  tools: "Tool & Platform",
};

const DEFAULT_TECH_MAP = {
  python: ["Django", "DRF", "REST APIs", "Automation"],
  javascript: ["ES6+", "DOM", "Async/Await", "APIs"],
  "react.js": ["Hooks", "Axios", "Vite", "Components"],
  react: ["Hooks", "Axios", "Vite", "Components"],
  django: ["DRF", "ORM", "JWT", "REST APIs"],
  "django rest framework": ["Serializers", "ViewSets", "JWT", "Throttling"],
  drf: ["Serializers", "ViewSets", "JWT", "Throttling"],
  sql: ["MySQL", "PostgreSQL", "Queries", "Joins"],
  postgresql: ["PostgreSQL", "Schema Design", "Indexes", "SQL"],
  mysql: ["MySQL", "Relational Schema", "Queries", "SQL"],
  "html5 & css3": ["Flexbox", "Grid", "Responsive", "A11y"],
  html: ["HTML5", "Semantic Markup", "A11y"],
  css: ["Flexbox", "Grid", "Animations", "Responsive"],
  "tailwind css": ["Utility-First", "Responsive", "Custom Design"],
  bootstrap: ["Responsive Layouts", "Components", "CSS"],
  git: ["Version Control", "Branches", "Workflow"],
  github: ["Repositories", "Pull Requests", "CI/CD"],
  docker: ["Containers", "Images", "Docker Compose"],
};

const getSkillLevel = (skill) => {
  if (skill.level && skill.level.trim()) {
    return skill.level.trim();
  }
  const p = skill.proficiency ?? 70;
  if (p >= 85) return "Advanced";
  if (p >= 70) return "Intermediate";
  if (p >= 50) return "Working Knowledge";
  return "Familiar";
};

const getLevelWidth = (level, proficiency) => {
  switch (level) {
    case "Advanced":
      return 90;
    case "Intermediate":
      return 75;
    case "Working Knowledge":
      return 55;
    case "Familiar":
      return 38;
    default:
      return Math.min(100, Math.max(30, proficiency || 70));
  }
};

const SkillCard = ({ skill }) => {
  const IconComponent = ICON_MAP[skill.icon?.toLowerCase()] || Code;
  const categoryLabel = CATEGORY_LABELS[skill.category] || skill.category;

  const [cardRef, isIntersecting] = useIntersectionObserver({ triggerOnce: true });

  const level = getSkillLevel(skill);
  const barWidth = getLevelWidth(level, skill.proficiency);

  const techList =
    Array.isArray(skill.technologies) && skill.technologies.length > 0
      ? skill.technologies
      : DEFAULT_TECH_MAP[skill.name?.toLowerCase()] || [];

  return (
    <CardSpotlightReflection>
      <article ref={cardRef} className="skill-card animated-border-hover">
        <div className="skill-card__header">
          <div className="skill-card__icon">
            <IconComponent size={20} />
          </div>
          <span className={`skill-category-badge skill-category--${skill.category}`}>
            {categoryLabel}
          </span>
        </div>

        <h3 className="skill-card__name">{skill.name}</h3>

        {skill.description && (
          <p className="skill-card__desc">{skill.description}</p>
        )}

        <div className="skill-card__proficiency">
          <div className="skill-card__proficiency-header">
            <span className="proficiency-label">Proficiency</span>
            <span className="proficiency-level-tag">{level}</span>
          </div>

          <div className="skill-card__progress-track">
            <div
              className="skill-card__progress-bar"
              style={{
                width: isIntersecting ? `${barWidth}%` : "0%",
                transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </div>
        </div>

        {techList && techList.length > 0 && (
          <div className="skill-card__tech-row">
            <span className="skill-tech-dots">
              {techList.slice(0, 4).join(" • ")}
            </span>
          </div>
        )}
      </article>
    </CardSpotlightReflection>
  );
};

export default SkillCard;