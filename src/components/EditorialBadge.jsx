import React from 'react';

export default function EditorialBadge({
  children,
  variant = 'default',
  className = '',
  size = 'md'
}) {
  const baseStyles = 'inline-flex items-center font-mono font-medium uppercase tracking-wider transition-colors';

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 rounded-sm',
    md: 'text-xs px-2.5 py-1 rounded-sm',
    lg: 'text-xs sm:text-sm px-3 py-1.5 rounded-sm'
  };

  const variants = {
    default: 'bg-sand dark:bg-earthDark-surface text-charcoal dark:text-earthDark-text border border-charcoal/15 dark:border-earthDark-border',
    forest: 'bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg border border-forest-light dark:border-earthDark-border font-semibold',
    terracotta: 'bg-terracotta text-ivory border border-terracotta-dark',
    mustard: 'bg-mustard/20 dark:bg-earthDark-mustard/15 text-charcoal dark:text-earthDark-mustard border border-mustard/40 dark:border-earthDark-mustard/40',
    sage: 'bg-sage/20 dark:bg-earthDark-accent/15 text-forest dark:text-earthDark-accent border border-sage/40 dark:border-earthDark-accent/40',
    outline: 'bg-transparent text-charcoal/80 dark:text-earthDark-muted border border-charcoal/20 dark:border-earthDark-border',
    darkOutline: 'bg-transparent text-ivory/80 border border-ivory/30'
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
}
