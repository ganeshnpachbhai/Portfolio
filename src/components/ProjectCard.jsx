import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, Layers, Terminal, Sparkles, UserCheck } from 'lucide-react';
import EditorialBadge from './EditorialBadge';
import Button from './Button';

export default function ProjectCard({
  project,
  index = 0,
  layout = 'alternating' // 'alternating', 'grid', 'compact'
}) {
  const isEven = index % 2 === 0;
  const isAlternating = layout === 'alternating';

  return (
    <article
      className={`group relative bg-sand/40 dark:bg-earthDark-surface/80 border border-charcoal/15 dark:border-earthDark-border hover:border-forest/40 dark:hover:border-earthDark-accent transition-all duration-300 rounded-sm overflow-hidden shadow-sm hover:shadow-editorial-lg dark:hover:shadow-editorial-dark ${
        project.featured ? 'ring-1 ring-forest/30 dark:ring-earthDark-accent/40 bg-sand/60 dark:bg-earthDark-card/50' : ''
      }`}
    >
      {/* Top Editorial Index Bar */}
      <div className="flex items-center justify-between px-5 py-2.5 bg-sand/80 dark:bg-earthDark-card border-b border-charcoal/10 dark:border-earthDark-border font-mono text-[11px] text-charcoal/70 dark:text-earthDark-muted">
        <div className="flex items-center gap-2">
          <span className="font-bold text-forest dark:text-earthDark-accent">0{index + 1}.</span>
          <span className="uppercase tracking-wider">{project.category}</span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 text-terracotta font-semibold">
              <Sparkles className="w-3 h-3" /> FEATURED
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span>{project.year}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-forest dark:bg-earthDark-accent" />
          <span className="text-forest/80 dark:text-earthDark-accent font-medium">{project.status}</span>
        </div>
      </div>

      <div
        className={`p-6 sm:p-8 lg:p-10 ${
          isAlternating
            ? `grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                !isEven ? 'lg:grid-flow-dense' : ''
              }`
            : 'flex flex-col gap-6'
        }`}
      >
        {/* Project Visual / Screenshot / Typographic Composition */}
        <div
          className={`${
            isAlternating
              ? `lg:col-span-7 ${!isEven ? 'lg:col-start-6' : ''}`
              : 'w-full'
          }`}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="block relative overflow-hidden rounded-sm border border-charcoal/20 dark:border-earthDark-border bg-ivory dark:bg-earthDark-card group/img shadow-inner"
          >
            {project.coverImage ? (
              <div className="aspect-[16/10] overflow-hidden bg-ivory dark:bg-earthDark-card relative">
                <img
                  src={project.coverImage}
                  alt={`${project.title} - Main Interface Cover`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest/5 dark:bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 right-3 opacity-0 group-hover/img:opacity-100 transition-opacity">
                  <span className="bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg text-xs font-mono px-3 py-1.5 rounded-sm shadow-md inline-flex items-center gap-1.5 font-semibold">
                    Explore Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ) : (
              /* Typographic Editorial Placeholder for Projects without screenshots */
              <div className="aspect-[16/10] p-6 sm:p-8 bg-forest dark:bg-earthDark-card text-ivory flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
                  {project.category.includes('Desktop') ? (
                    <Terminal className="w-64 h-64 text-ivory" />
                  ) : (
                    <Layers className="w-64 h-64 text-ivory" />
                  )}
                </div>

                <div className="flex items-center justify-between border-b border-ivory/20 dark:border-earthDark-border pb-4">
                  <span className="font-mono text-xs text-mustard dark:text-earthDark-mustard tracking-widest uppercase">
                    GANESH.DEV // SPECIMEN
                  </span>
                  <span className="font-mono text-xs text-ivory/60 dark:text-earthDark-muted">{project.year}</span>
                </div>

                <div className="my-auto py-6">
                  <span className="font-mono text-xs text-sage dark:text-earthDark-accent tracking-wider block mb-2 uppercase">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/70 dark:text-earthDark-muted line-clamp-2 max-w-md font-sans">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between pt-4 border-t border-ivory/20 dark:border-earthDark-border text-xs font-mono text-ivory/80 dark:text-earthDark-muted">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-mustard dark:bg-earthDark-mustard animate-pulse" />
                    <span>VERIFIED REPOSITORY</span>
                  </div>
                  <span className="text-mustard dark:text-earthDark-mustard inline-flex items-center gap-1 group-hover/img:translate-x-1 transition-transform">
                    View Specifications <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            )}
          </Link>
        </div>

        {/* Project Content / Editorial Dossier */}
        <div
          className={`${
            isAlternating
              ? `lg:col-span-5 ${!isEven ? 'lg:col-start-1' : ''}`
              : 'w-full'
          } flex flex-col justify-between`}
        >
          <div>
            {/* Category and Sub-label */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <EditorialBadge variant="forest" size="sm">
                {project.filterCategory}
              </EditorialBadge>
              <EditorialBadge variant="default" size="sm">
                {project.year}
              </EditorialBadge>
            </div>

            {/* Title */}
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text tracking-tight group-hover:text-forest dark:group-hover:text-earthDark-accent transition-colors mb-3">
              <Link to={`/projects/${project.slug}`}>
                {project.title}
              </Link>
            </h3>

            {/* Short Tagline / Description */}
            <p className="text-sm font-medium text-forest/90 dark:text-earthDark-accent mb-3 italic font-serif">
              "{project.tagline}"
            </p>

            <p className="text-sm text-charcoal/80 dark:text-earthDark-muted leading-relaxed mb-4 font-sans">
              {project.description}
            </p>

            {/* My Contribution Snippet */}
            {project.myContribution && (
              <div className="p-3 bg-ivory/70 dark:bg-earthDark-card/60 border border-charcoal/10 dark:border-earthDark-border rounded-sm mb-5 text-xs">
                <span className="font-mono text-[10px] text-terracotta uppercase tracking-wider font-bold block mb-1 flex items-center gap-1">
                  <UserCheck className="w-3 h-3" /> Key Contribution:
                </span>
                <p className="text-charcoal/75 dark:text-earthDark-muted/90 leading-relaxed font-sans line-clamp-2">
                  {project.myContribution}
                </p>
              </div>
            )}

            {/* Technologies */}
            <div className="mb-6">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-charcoal/60 dark:text-earthDark-muted/70 mb-2">
                Engineered With:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 bg-ivory dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border text-charcoal/90 dark:text-earthDark-text rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-charcoal/15 dark:border-earthDark-border">
            <Button
              to={`/projects/${project.slug}`}
              variant="primary"
              size="sm"
              icon={ArrowRight}
            >
              Case Study
            </Button>

            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                variant="terracotta"
                size="sm"
                icon={ExternalLink}
              >
                Live Demo
              </Button>
            )}

            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                variant="secondary"
                size="sm"
                icon={Github}
              >
                Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
