import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Copy, Check, ArrowUp, Heart, ArrowUpRight, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Footer({ onOpenContact }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text border-t border-forest-light dark:border-earthDark-border relative overflow-hidden transition-colors duration-300">
      {/* Editorial Decorative Grid Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-16 border-b border-ivory/15 dark:border-earthDark-border">
          {/* Column 1: Editorial Brand Masthead */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-terracotta text-ivory flex items-center justify-center font-serif text-xl font-bold shadow-md">
                G
              </div>
              <div>
                <span className="font-mono text-lg font-bold tracking-tight text-ivory">
                  {siteConfig.brandName}
                </span>
                <span className="block font-mono text-[10px] tracking-widest text-mustard dark:text-earthDark-mustard uppercase">
                  PROJECT SHOWCASE STUDIO
                </span>
              </div>
            </div>

            <p className="text-sm text-ivory/80 dark:text-earthDark-muted leading-relaxed font-sans max-w-sm">
              Portfolio and case study archives of Ganesh Pachbhai. Built to demonstrate real-world Python, Django, database, and responsive frontend architectures.
            </p>

            {/* Email quick copy */}
            <div className="pt-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-mustard dark:text-earthDark-mustard mb-2">
                Direct Contact Inquiries
              </span>
              <div className="inline-flex items-center gap-2 bg-forest-dark/80 dark:bg-earthDark-card px-3 py-2 rounded-sm border border-ivory/20 dark:border-earthDark-border font-mono text-xs">
                <span className="text-ivory dark:text-earthDark-text select-all">{siteConfig.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 hover:text-mustard dark:hover:text-earthDark-mustard text-ivory/60 dark:text-earthDark-muted transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-mustard dark:text-earthDark-mustard" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              {copied && (
                <span className="block text-[11px] font-mono text-mustard dark:text-earthDark-mustard mt-1">
                  ✓ Email copied to clipboard!
                </span>
              )}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard font-semibold">
              Index & Pages
            </h4>
            <ul className="space-y-2.5 font-mono text-xs">
              <li>
                <Link to="/" className="text-ivory/80 dark:text-earthDark-muted hover:text-ivory dark:hover:text-earthDark-text hover:underline transition-colors flex items-center gap-1.5">
                  <span>/</span> Home Studio
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-ivory/80 dark:text-earthDark-muted hover:text-ivory dark:hover:text-earthDark-text hover:underline transition-colors flex items-center gap-1.5">
                  <span>/projects</span> Work Catalogue
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ivory/80 dark:text-earthDark-muted hover:text-ivory dark:hover:text-earthDark-text hover:underline transition-colors flex items-center gap-1.5">
                  <span>/about</span> About & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/experience" className="text-ivory/80 dark:text-earthDark-muted hover:text-ivory dark:hover:text-earthDark-text hover:underline transition-colors flex items-center gap-1.5">
                  <span>/experience</span> Career & Education
                </Link>
              </li>
              <li className="pt-1 flex items-center gap-3">
                <a
                  href={siteConfig.resumeUrl}
                  download="Ganesh_Pachbhai_Resume.pdf"
                  className="text-ivory/80 dark:text-earthDark-muted hover:text-mustard dark:hover:text-earthDark-mustard hover:underline transition-colors flex items-center gap-1"
                >
                  Download Resume
                </a>
                <span className="text-ivory/30 dark:text-earthDark-border">•</span>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 dark:text-earthDark-muted hover:text-mustard dark:hover:text-earthDark-mustard hover:underline transition-colors inline-flex items-center gap-1"
                >
                  View Tab <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Colophon & Social Profiles */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard font-semibold">
              Digital Networks
            </h4>
            <p className="text-xs text-ivory/70 dark:text-earthDark-muted leading-relaxed">
              Explore open-source repositories, review professional background, or initiate a conversation directly:
            </p>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between p-2.5 bg-forest-dark/60 dark:bg-earthDark-card hover:bg-forest-light dark:hover:bg-earthDark-card/80 border border-ivory/15 dark:border-earthDark-border rounded-sm text-ivory transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-mustard dark:text-earthDark-mustard" />
                  GitHub: @ganeshnpachbhai
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between p-2.5 bg-forest-dark/60 dark:bg-earthDark-card hover:bg-forest-light dark:hover:bg-earthDark-card/80 border border-ivory/15 dark:border-earthDark-border rounded-sm text-ivory transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-mustard dark:text-earthDark-mustard" />
                  LinkedIn: ganesh-pachbhai
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <button
                onClick={onOpenContact}
                className="inline-flex items-center justify-between p-2.5 bg-terracotta/90 hover:bg-terracotta border border-terracotta-dark rounded-sm text-ivory transition-all group cursor-pointer text-left"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Send Dispatch Message
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-ivory/60 dark:text-earthDark-muted/60">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} GANESH PACHBHAI.</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">EARTHY EDITORIAL DESIGN</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-mustard dark:text-earthDark-mustard">{siteConfig.meta.editorialIssue}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-ivory/80 dark:text-earthDark-muted hover:text-mustard dark:hover:text-earthDark-mustard hover:underline cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
