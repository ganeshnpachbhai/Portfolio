import React from 'react';
import { Code2, Server, Layout, Database, Wrench, CheckCircle2, FolderGit2 } from 'lucide-react';
import EditorialBadge from './EditorialBadge';

const categoryIcons = {
  programming: Code2,
  backend: Server,
  frontend: Layout,
  database: Database,
  tools: Wrench
};

export default function SkillGroup({ category, index = 0 }) {
  const Icon = categoryIcons[category.id] || Code2;

  return (
    <div className="bg-sand/30 dark:bg-earthDark-surface/80 border border-charcoal/15 dark:border-earthDark-border rounded-sm p-6 sm:p-7 hover:border-forest/40 dark:hover:border-earthDark-accent hover:bg-sand/50 dark:hover:bg-earthDark-card/70 transition-all duration-300 shadow-sm flex flex-col justify-between">
      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between pb-4 border-b border-charcoal/10 dark:border-earthDark-border mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg flex items-center justify-center shadow-plate-sm dark:shadow-plate-sm-dark">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-forest/70 dark:text-earthDark-accent/80 font-semibold block">
                0{index + 1} // DOMAIN
              </span>
              <h3 className="font-serif text-xl font-bold text-charcoal dark:text-earthDark-text">
                {category.title}
              </h3>
            </div>
          </div>
          <span className="font-mono text-xs text-charcoal/50 dark:text-earthDark-muted/60">
            {category.skills.length} Techs
          </span>
        </div>

        {/* Category Subtitle */}
        <p className="text-xs text-charcoal/70 dark:text-earthDark-muted mb-5 font-sans leading-relaxed">
          {category.subtitle}
        </p>

        {/* Skills List */}
        <div className="space-y-3.5">
          {category.skills.map((skill) => (
            <div
              key={skill.name}
              className={`p-3.5 rounded-sm border transition-all ${
                skill.highlight
                  ? 'bg-ivory dark:bg-earthDark-card border-forest/20 dark:border-earthDark-border shadow-xs'
                  : 'bg-ivory/60 dark:bg-earthDark-card/60 border-charcoal/10 dark:border-earthDark-border/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-sm font-bold text-charcoal dark:text-earthDark-text flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${skill.highlight ? 'text-forest dark:text-earthDark-accent' : 'text-sage'}`} />
                  {skill.name}
                </span>
                <EditorialBadge
                  variant={skill.highlight ? 'forest' : 'default'}
                  size="sm"
                >
                  {skill.level}
                </EditorialBadge>
              </div>

              <p className="text-xs text-charcoal/70 dark:text-earthDark-muted pl-5 leading-normal mb-2">
                {skill.description}
              </p>

              {/* Verified Project Usage Tags */}
              {skill.usedIn && skill.usedIn.length > 0 && (
                <div className="pl-5 pt-1 flex flex-wrap items-center gap-1">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal/45 dark:text-earthDark-muted/50 mr-1 flex items-center gap-0.5">
                    <FolderGit2 className="w-2.5 h-2.5 text-terracotta" /> Used in:
                  </span>
                  {skill.usedIn.map((proj) => (
                    <span
                      key={proj}
                      className="font-mono text-[9px] px-1.5 py-0.5 rounded-xs bg-sand/60 dark:bg-earthDark-surface text-charcoal/80 dark:text-earthDark-muted border border-charcoal/10 dark:border-earthDark-border"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-3 border-t border-charcoal/10 dark:border-earthDark-border flex items-center justify-between font-mono text-[10px] text-charcoal/40 dark:text-earthDark-muted/50">
        <span>VERIFIED PRACTICAL CAPABILITY</span>
        <span>PRODUCTION TESTED</span>
      </div>
    </div>
  );
}
