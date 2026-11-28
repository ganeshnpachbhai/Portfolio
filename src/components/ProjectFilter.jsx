import React from 'react';
import { Filter, Code2, Tag } from 'lucide-react';

export default function ProjectFilter({
  categories,
  activeCategory,
  onSelectCategory,
  counts = {},
  techList = [],
  activeTech = 'All Tech',
  onSelectTech
}) {
  return (
    <div className="space-y-4 mb-10 pb-6 border-b border-charcoal/15 dark:border-earthDark-border">
      {/* Category Filter Row */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        <span className="font-mono text-xs uppercase tracking-widest text-charcoal/60 dark:text-earthDark-muted/70 mr-1 hidden sm:inline-flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-forest dark:text-earthDark-accent" /> Category:
        </span>
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = counts[category] !== undefined ? counts[category] : null;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`font-mono text-xs sm:text-sm px-3.5 py-1.5 rounded-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer border ${
                isActive
                  ? 'bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg border-forest dark:border-earthDark-accent shadow-plate-sm dark:shadow-plate-sm-dark -translate-y-0.5 font-bold'
                  : 'bg-sand/40 dark:bg-earthDark-card/70 text-charcoal/80 dark:text-earthDark-muted border-charcoal/15 dark:border-earthDark-border hover:border-charcoal/40 dark:hover:border-earthDark-accent hover:bg-sand dark:hover:bg-earthDark-surface'
              }`}
            >
              <span>{category}</span>
              {count !== null && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive
                      ? 'bg-mustard dark:bg-earthDark-mustard text-forest dark:text-earthDark-bg'
                      : 'bg-charcoal/10 dark:bg-earthDark-surface text-charcoal/70 dark:text-earthDark-muted'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Optional Technology Filter Row */}
      {techList && techList.length > 0 && onSelectTech && (
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 border-t border-charcoal/10 dark:border-earthDark-border/60">
          <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal/50 dark:text-earthDark-muted/60 mr-1 hidden sm:inline-flex items-center gap-1">
            <Code2 className="w-3 h-3 text-terracotta" /> Tech Stack:
          </span>
          {techList.map((tech) => {
            const isTechActive = activeTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onSelectTech(tech)}
                className={`font-mono text-[11px] sm:text-xs px-2.5 py-1 rounded-sm transition-all cursor-pointer border ${
                  isTechActive
                    ? 'bg-terracotta text-ivory border-terracotta font-semibold shadow-xs'
                    : 'bg-ivory dark:bg-earthDark-surface text-charcoal/70 dark:text-earthDark-muted border-charcoal/15 dark:border-earthDark-border hover:bg-sand dark:hover:bg-earthDark-card'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
