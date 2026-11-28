import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  download = false,
  target,
  rel,
  disabled = false,
  type = 'button'
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest dark:focus-visible:ring-earthDark-accent';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 font-mono',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5 font-medium'
  };

  const variants = {
    primary:
      'bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg hover:bg-forest-light dark:hover:bg-sage-light active:bg-forest-dark shadow-plate dark:shadow-plate-dark hover:-translate-x-0.5 hover:-translate-y-0.5 border border-forest-dark dark:border-earthDark-border font-semibold',
    terracotta:
      'bg-terracotta text-ivory hover:bg-terracotta-dark active:bg-terracotta-dark shadow-plate-terracotta hover:-translate-x-0.5 hover:-translate-y-0.5 border border-terracotta-dark font-semibold',
    secondary:
      'bg-sand dark:bg-earthDark-surface text-charcoal dark:text-earthDark-text hover:bg-sand-dark dark:hover:bg-earthDark-card active:bg-sand-dark border border-charcoal/20 dark:border-earthDark-border shadow-plate-sm dark:shadow-plate-sm-dark hover:-translate-x-0.5 hover:-translate-y-0.5',
    outline:
      'bg-transparent text-charcoal dark:text-earthDark-text border-2 border-charcoal/70 dark:border-earthDark-border hover:bg-charcoal dark:hover:bg-earthDark-surface hover:text-ivory dark:hover:text-earthDark-text active:bg-charcoal-dark',
    forestOutline:
      'bg-transparent text-forest dark:text-earthDark-accent border-2 border-forest dark:border-earthDark-accent hover:bg-forest dark:hover:bg-earthDark-accent hover:text-ivory dark:hover:text-earthDark-bg active:bg-forest-dark',
    darkOutline:
      'bg-transparent text-ivory border-2 border-ivory/50 hover:bg-ivory hover:text-forest active:bg-ivory/90',
    ghost:
      'bg-transparent text-charcoal dark:text-earthDark-text hover:bg-sand/60 dark:hover:bg-earthDark-surface/80 active:bg-sand underline-offset-4 hover:underline'
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variants[variant] || variants.primary} ${
    disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`group ${combinedClasses}`}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target || (href.startsWith('http') ? '_blank' : undefined)}
        rel={rel || (href.startsWith('http') ? 'noopener noreferrer' : undefined)}
        download={download}
        className={`group ${combinedClasses}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${combinedClasses}`}
    >
      {content}
    </button>
  );
}
