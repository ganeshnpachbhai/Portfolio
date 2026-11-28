import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, Mail, Github, Linkedin, Sparkles, ArrowDown, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { projects } from '../data/projects';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';

export default function Hero({ onOpenContact }) {
  const featuredProject = projects.find((p) => p.featured) || projects[0];

  return (
    <section className="relative pt-8 pb-16 sm:pb-24 lg:pt-14 lg:pb-32 overflow-hidden border-b border-charcoal/15 dark:border-earthDark-border bg-ivory dark:bg-earthDark-bg editorial-grid-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Issue Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 sm:mb-12 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-forest dark:bg-earthDark-accent rounded-full animate-pulse" />
            <span className="font-bold tracking-wider text-forest dark:text-earthDark-accent uppercase">
              {siteConfig.meta.editorialIssue}
            </span>
            <span className="hidden sm:inline text-charcoal/30 dark:text-earthDark-border">•</span>
            <span className="hidden sm:inline text-charcoal/60 dark:text-earthDark-muted/80">
              PORTFOLIO CATALOGUE & CASE STUDIES
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-charcoal/60 dark:text-earthDark-muted/80">{siteConfig.location}</span>
            <EditorialBadge variant="sage" size="sm">
              {siteConfig.status}
            </EditorialBadge>
          </div>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Introductory Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sand/80 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border rounded-sm">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="font-mono text-xs uppercase tracking-widest font-bold text-forest dark:text-earthDark-accent">
                PYTHON FULL STACK DEVELOPER
              </span>
            </div>

            {/* Main Editorial Heading */}
            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-charcoal dark:text-earthDark-text leading-[1.08]">
                Building digital experiences that{' '}
                <span className="italic text-forest dark:text-earthDark-accent underline decoration-mustard/60 dark:decoration-earthDark-mustard/60 decoration-wavy decoration-2">
                  solve real problems.
                </span>
              </h1>
            </div>

            {/* Supporting Introduction */}
            <p className="text-base sm:text-lg lg:text-xl text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans max-w-2xl">
              I'm <strong className="text-charcoal dark:text-earthDark-text font-semibold">Ganesh Pachbhai</strong>, a Python Full Stack Developer passionate about building useful web applications, robust Django backends, and thoughtful digital experiences.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                to="/projects"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                className="font-mono text-xs sm:text-sm"
              >
                View My Work
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  href={siteConfig.resumeUrl}
                  download="Ganesh_Pachbhai_Resume.pdf"
                  variant="secondary"
                  size="lg"
                  icon={FileDown}
                  className="font-mono text-xs sm:text-sm"
                >
                  Download Resume
                </Button>
                <Button
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  icon={ExternalLink}
                  className="font-mono text-xs sm:text-sm hidden sm:inline-flex"
                >
                  View Tab
                </Button>
              </div>

              <Button
                onClick={onOpenContact}
                variant="terracotta"
                size="lg"
                icon={Mail}
                className="font-mono text-xs sm:text-sm"
              >
                Contact Me
              </Button>
            </div>

            {/* Social Network Chips & Verification Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-charcoal/70 dark:text-earthDark-muted border-t border-charcoal/15 dark:border-earthDark-border">
              <span className="uppercase tracking-wider text-charcoal/50 dark:text-earthDark-muted/60 text-[11px]">
                Verified Profiles:
              </span>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-forest dark:hover:text-earthDark-accent transition-colors py-1 px-2.5 rounded-sm bg-sand/40 dark:bg-earthDark-surface border border-charcoal/10 dark:border-earthDark-border"
              >
                <Github className="w-3.5 h-3.5 text-forest dark:text-earthDark-accent" />
                <span>github.com/ganeshnpachbhai</span>
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-forest dark:hover:text-earthDark-accent transition-colors py-1 px-2.5 rounded-sm bg-sand/40 dark:bg-earthDark-surface border border-charcoal/10 dark:border-earthDark-border"
              >
                <Linkedin className="w-3.5 h-3.5 text-terracotta" />
                <span>linkedin.com/in/ganesh-pachbhai</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Profile & Featured Project Teaser */}
          <div className="lg:col-span-5 space-y-6">
            {/* Editorial Portrait Presentation Card */}
            <div className="relative bg-sand/70 dark:bg-earthDark-surface border-2 border-forest dark:border-earthDark-accent p-4 sm:p-5 rounded-sm shadow-plate dark:shadow-plate-dark">
              {/* Top Card Badge Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-[10px] text-charcoal/70 dark:text-earthDark-muted">
                <span className="uppercase tracking-wider font-semibold text-forest dark:text-earthDark-accent">
                  FIGURE 1.0 // AUTHOR PROFILE
                </span>
                <span className="text-terracotta font-semibold">NAGPUR, IN</span>
              </div>

              {/* Portrait & Monograph Details */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 relative">
                  <div className="aspect-[4/5] overflow-hidden rounded-sm border border-charcoal/20 dark:border-earthDark-border bg-ivory dark:bg-earthDark-card">
                    <img
                      src={siteConfig.profileImage}
                      alt="Ganesh Pachbhai - Python Full Stack Developer"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="absolute -bottom-2 -right-2 bg-terracotta text-ivory text-[9px] font-mono px-2 py-0.5 rounded-sm shadow-sm font-semibold">
                    DEV-ENG
                  </span>
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <span className="font-mono text-[10px] text-forest/70 dark:text-earthDark-accent/80 uppercase tracking-widest block font-semibold">
                    B.Tech IT Graduate
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal dark:text-earthDark-text">
                    Ganesh Pachbhai
                  </h3>
                  <p className="text-xs text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                    Specialized in Django, Python web services, SQL relational schemas, and responsive UI engineering.
                  </p>

                  <div className="pt-2 font-mono text-[11px] text-charcoal/80 dark:text-earthDark-muted space-y-1">
                    <div className="flex justify-between border-b border-charcoal/10 dark:border-earthDark-border pb-1">
                      <span className="text-charcoal/60 dark:text-earthDark-muted/60">Education:</span>
                      <span className="font-semibold text-charcoal dark:text-earthDark-text">B.Tech Graduate (CGPA 7.56)</span>
                    </div>
                    <div className="flex justify-between border-b border-charcoal/10 dark:border-earthDark-border pb-1">
                      <span className="text-charcoal/60 dark:text-earthDark-muted/60">Leadership:</span>
                      <span className="font-semibold text-forest dark:text-earthDark-accent">Ex-Technical Head (TechnorIThm)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Project Teaser Card */}
            {featuredProject && (
              <div className="bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border p-4 sm:p-5 rounded-sm shadow-sm hover:border-forest/50 dark:hover:border-earthDark-accent/50 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-terracotta">
                      FEATURED SHOWCASE
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-charcoal/60 dark:text-earthDark-muted">
                    {featuredProject.category}
                  </span>
                </div>

                <Link
                  to={`/projects/${featuredProject.slug}`}
                  className="group block"
                >
                  <h4 className="font-serif text-lg font-bold text-charcoal dark:text-earthDark-text group-hover:text-forest dark:group-hover:text-earthDark-accent transition-colors flex items-center justify-between">
                    <span>{featuredProject.title}</span>
                    <ArrowRight className="w-4 h-4 text-forest dark:text-earthDark-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </h4>
                  <p className="text-xs text-charcoal-muted dark:text-earthDark-muted mt-1 line-clamp-2 font-sans">
                    {featuredProject.tagline}
                  </p>
                </Link>

                <div className="mt-3 pt-3 border-t border-charcoal/10 dark:border-earthDark-border flex items-center justify-between text-xs font-mono">
                  <div className="flex gap-1.5 overflow-hidden">
                    {featuredProject.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-[10px] bg-sand dark:bg-earthDark-surface px-1.5 py-0.5 rounded-sm text-charcoal/80 dark:text-earthDark-text border border-charcoal/10 dark:border-earthDark-border">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/projects/${featuredProject.slug}`}
                    className="text-forest dark:text-earthDark-accent hover:text-terracotta font-semibold text-xs inline-flex items-center gap-1"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 pt-8 border-t border-charcoal/10 dark:border-earthDark-border flex items-center justify-between text-xs font-mono text-charcoal/50 dark:text-earthDark-muted/50">
          <div className="flex items-center gap-2">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-forest dark:text-earthDark-accent" />
            <span className="uppercase tracking-widest text-[11px]">
              Scroll down to explore featured work & case studies
            </span>
          </div>

          <span className="hidden sm:inline">
            SECTION // 01 OF 05
          </span>
        </div>
      </div>
    </section>
  );
}
