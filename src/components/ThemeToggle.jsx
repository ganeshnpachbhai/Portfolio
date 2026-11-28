import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Laptop, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '', variant = 'compact' }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions = [
    { id: 'light', label: 'Light Mode', icon: Sun },
    { id: 'dark', label: 'Dark Mode', icon: Moon },
    { id: 'system', label: 'System Theme', icon: Laptop }
  ];

  const currentIcon = () => {
    if (theme === 'system') {
      return <Laptop className="w-4 h-4 text-forest dark:text-earthDark-accent" />;
    }
    return resolvedTheme === 'dark' ? (
      <Moon className="w-4 h-4 text-earthDark-mustard" />
    ) : (
      <Sun className="w-4 h-4 text-terracotta" />
    );
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 sm:px-2.5 sm:py-2 rounded-sm border border-charcoal/20 dark:border-earthDark-border bg-sand/50 dark:bg-earthDark-surface text-charcoal dark:text-earthDark-text hover:bg-sand dark:hover:bg-earthDark-card transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-plate-sm dark:shadow-plate-sm-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest dark:focus-visible:ring-earthDark-accent"
        aria-label={`Select theme: current theme is ${theme}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="transition-transform duration-300 hover:rotate-12">
          {currentIcon()}
        </span>
        <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-wider font-semibold text-charcoal/80 dark:text-earthDark-muted">
          {theme}
        </span>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-44 rounded-sm bg-ivory dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border shadow-editorial-lg dark:shadow-editorial-dark py-1 z-50 animate-in fade-in zoom-in-95 duration-150 font-mono text-xs"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-charcoal/50 dark:text-earthDark-muted/60 border-b border-charcoal/10 dark:border-earthDark-border">
            Display Theme
          </div>

          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => {
                  setTheme(opt.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-sand/70 dark:bg-earthDark-card font-bold text-forest dark:text-earthDark-accent'
                    : 'text-charcoal/80 dark:text-earthDark-muted hover:bg-sand/40 dark:hover:bg-earthDark-card/70'
                }`}
                role="menuitem"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{opt.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-terracotta" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
