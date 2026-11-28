import React from 'react';
import EditorialBadge from './EditorialBadge';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  badgeText,
  align = 'left',
  theme = 'light',
  className = '',
  action
}) {
  const isDark = theme === 'dark';

  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {/* Top Meta Line */}
      <div className={`flex flex-wrap items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-mustard' : 'bg-terracotta'}`} />
          {eyebrow && (
            <span className={`font-mono text-xs uppercase tracking-widest font-semibold ${
              isDark ? 'text-ivory/70' : 'text-forest dark:text-earthDark-accent'
            }`}>
              {eyebrow}
            </span>
          )}
        </div>

        {badgeText && (
          <EditorialBadge variant={isDark ? 'mustard' : 'default'} size="sm">
            {badgeText}
          </EditorialBadge>
        )}
      </div>

      {/* Main Serif Headline */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${align === 'center' ? 'md:flex-col items-center' : ''}`}>
        <div className="max-w-2xl">
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight ${
            isDark ? 'text-ivory' : 'text-charcoal dark:text-earthDark-text'
          }`}>
            {title}
          </h2>

          {subtitle && (
            <p className={`mt-3 text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-ivory/80' : 'text-charcoal-muted dark:text-earthDark-muted'
            }`}>
              {subtitle}
            </p>
          )}
        </div>

        {action && (
          <div className="shrink-0 pt-2 md:pt-0">
            {action}
          </div>
        )}
      </div>

      {/* Editorial Decorative Rule */}
      <div className="mt-6 flex items-center gap-2">
        <div className={`h-0.5 w-12 ${isDark ? 'bg-mustard' : 'bg-forest dark:bg-earthDark-accent'}`} />
        <div className={`h-[1px] flex-1 ${isDark ? 'bg-ivory/20' : 'bg-charcoal/15 dark:bg-earthDark-border'}`} />
        <span className={`font-mono text-[10px] tracking-widest ${isDark ? 'text-ivory/40' : 'text-charcoal/40 dark:text-earthDark-muted/50'}`}>
          GANESH.DEV
        </span>
      </div>
    </div>
  );
}
