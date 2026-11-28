import React from 'react';
import { Briefcase, Calendar, MapPin, Check } from 'lucide-react';
import EditorialBadge from './EditorialBadge';

export default function Timeline({ experiences }) {
  return (
    <div className="relative border-l-2 border-charcoal/20 dark:border-earthDark-border ml-3 sm:ml-6 space-y-12 py-2">
      {experiences.map((exp, index) => (
        <div key={exp.id} className="relative pl-6 sm:pl-10 group">
          {/* Timeline Node Stamp */}
          <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-forest dark:bg-earthDark-accent border-2 border-ivory dark:border-earthDark-bg ring-4 ring-forest/20 dark:ring-earthDark-accent/20 group-hover:scale-125 transition-transform" />

          {/* Timeline Card */}
          <div className="bg-sand/40 dark:bg-earthDark-surface/80 border border-charcoal/15 dark:border-earthDark-border rounded-sm p-6 sm:p-8 hover:border-forest/40 dark:hover:border-earthDark-accent hover:bg-sand/60 dark:hover:bg-earthDark-card transition-all duration-300 shadow-sm">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-charcoal/10 dark:border-earthDark-border">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <EditorialBadge variant="forest" size="sm">
                    {exp.type}
                  </EditorialBadge>
                  {exp.badge && (
                    <EditorialBadge variant="mustard" size="sm">
                      {exp.badge}
                    </EditorialBadge>
                  )}
                </div>
                <h3 className="font-serif text-2xl font-bold text-charcoal dark:text-earthDark-text">
                  {exp.role}
                </h3>
                <h4 className="font-mono text-sm font-semibold text-forest dark:text-earthDark-accent flex items-center gap-1.5 mt-0.5">
                  <Briefcase className="w-4 h-4" />
                  {exp.company}
                </h4>
              </div>

              <div className="flex flex-col sm:items-end text-xs font-mono text-charcoal/70 dark:text-earthDark-muted gap-1">
                <span className="inline-flex items-center gap-1.5 bg-ivory dark:bg-earthDark-card px-2.5 py-1 border border-charcoal/15 dark:border-earthDark-border rounded-sm font-semibold text-charcoal dark:text-earthDark-text">
                  <Calendar className="w-3.5 h-3.5 text-terracotta" />
                  {exp.period}
                </span>
                <span className="inline-flex items-center gap-1 text-charcoal/60 dark:text-earthDark-muted/80">
                  <MapPin className="w-3 h-3 text-terracotta" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="mb-6">
              <span className="block font-mono text-xs uppercase tracking-wider text-charcoal/60 dark:text-earthDark-muted/70 mb-3">
                Key Contributions & Scope:
              </span>
              <ul className="space-y-2.5">
                {exp.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2.5 text-sm text-charcoal/85 dark:text-earthDark-muted leading-relaxed">
                    <span className="mt-1 w-4 h-4 rounded-full bg-forest/10 dark:bg-earthDark-card text-forest dark:text-earthDark-accent flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Tags */}
            <div className="pt-4 border-t border-charcoal/10 dark:border-earthDark-border flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal/60 dark:text-earthDark-muted/70 mr-1">
                Tech Utilized:
              </span>
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-0.5 bg-ivory dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border text-charcoal/80 dark:text-earthDark-text rounded-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
