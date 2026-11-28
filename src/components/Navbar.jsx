import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, FileDown, ArrowUpRight, Mail, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from './Button';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 dark:bg-earthDark-bg/95 backdrop-blur-md shadow-sm border-b border-charcoal/15 dark:border-earthDark-border py-3'
          : 'bg-ivory dark:bg-earthDark-bg border-b border-charcoal/10 dark:border-earthDark-border/60 py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Monogram & Title */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Ganesh.dev Home"
          >
            <div className="w-10 h-10 rounded-sm bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg flex items-center justify-center font-serif text-xl font-bold shadow-plate-sm dark:shadow-plate-sm-dark group-hover:bg-forest-light dark:group-hover:bg-sage-light group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
              G
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm sm:text-base font-bold tracking-tight text-charcoal dark:text-earthDark-text group-hover:text-forest dark:group-hover:text-earthDark-accent transition-colors">
                {siteConfig.brandName}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-charcoal/60 dark:text-earthDark-muted uppercase">
                SHOWCASE STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-mono text-xs lg:text-sm px-3.5 py-2 rounded-sm transition-all duration-150 relative ${
                    active
                      ? 'text-forest dark:text-earthDark-accent font-bold bg-sand/70 dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border'
                      : 'text-charcoal/70 dark:text-earthDark-muted hover:text-charcoal dark:hover:text-earthDark-text hover:bg-sand/30 dark:hover:bg-earthDark-card/50'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-terracotta" />
                  )}
                </Link>
              );
            })}

            {/* Direct Contact Button */}
            <button
              onClick={onOpenContact}
              className="font-mono text-xs lg:text-sm px-3.5 py-2 rounded-sm text-charcoal/70 dark:text-earthDark-muted hover:text-charcoal dark:hover:text-earthDark-text hover:bg-sand/30 dark:hover:bg-earthDark-card/50 transition-all cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Items: Theme Toggle, Resume & Contact */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
            {/* Theme Toggle Button */}
            <ThemeToggle />

            {/* Resume Action */}
            <div className="relative group/resume">
              <Button
                href={siteConfig.resumeUrl}
                download="Ganesh_Pachbhai_Resume.pdf"
                variant="secondary"
                size="sm"
                icon={FileDown}
                className="font-mono text-xs"
              >
                Resume
              </Button>
            </div>

            <Button
              onClick={onOpenContact}
              variant="terracotta"
              size="sm"
              icon={ArrowUpRight}
              className="font-mono text-xs"
            >
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Trigger & Theme Switcher */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />

            <Button
              href={siteConfig.resumeUrl}
              download="Ganesh_Pachbhai_Resume.pdf"
              variant="secondary"
              size="sm"
              className="p-2"
              aria-label="Download Resume"
            >
              <FileDown className="w-4 h-4" />
            </Button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-sm text-charcoal dark:text-earthDark-text hover:bg-sand/60 dark:hover:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 border-t border-charcoal/15 dark:border-earthDark-border space-y-3 bg-ivory dark:bg-earthDark-bg">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-mono text-sm px-4 py-2.5 rounded-sm flex items-center justify-between ${
                      active
                        ? 'bg-forest dark:bg-earthDark-card text-ivory dark:text-earthDark-accent font-bold'
                        : 'text-charcoal dark:text-earthDark-muted hover:bg-sand/60 dark:hover:bg-earthDark-surface'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-xs opacity-60">→</span>
                  </Link>
                );
              })}

              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                className="font-mono text-sm px-4 py-2.5 rounded-sm flex items-center justify-between text-charcoal dark:text-earthDark-muted hover:bg-sand/60 dark:hover:bg-earthDark-surface w-full text-left"
              >
                <span>Contact</span>
                <span className="text-xs opacity-60">→</span>
              </button>
            </div>

            <div className="pt-4 border-t border-charcoal/15 dark:border-earthDark-border flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  href={siteConfig.resumeUrl}
                  download="Ganesh_Pachbhai_Resume.pdf"
                  variant="secondary"
                  size="sm"
                  icon={FileDown}
                  className="w-full justify-center font-mono text-xs"
                >
                  Download PDF
                </Button>
                <Button
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                  icon={ExternalLink}
                  className="w-full justify-center font-mono text-xs"
                >
                  View Tab
                </Button>
              </div>

              <Button
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                variant="terracotta"
                size="md"
                icon={Mail}
                className="w-full justify-center"
              >
                Have a project? Connect
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
