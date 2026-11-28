import React, { useState, useMemo } from 'react';
import { ArrowLeft, Sparkles, Filter, Code, Terminal, Layers } from 'lucide-react';
import { projects, projectCategories, popularTechFilters } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectFilter from '../components/ProjectFilter';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Projects({ onOpenContact }) {
  useDocumentTitle(
    'Work Catalogue & Projects',
    'Explore comprehensive case studies of real web applications, relational schemas, CRUD services, and responsive client interfaces built with Python, Django, SQL, and modern JavaScript.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTech, setActiveTech] = useState('All Tech');

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projectCategories.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = projects.filter((p) => {
          if (p.categories && p.categories.includes(cat)) return true;
          if (cat === 'Full Stack') return p.filterCategory === 'Full Stack' || p.category.includes('Full Stack');
          if (cat === 'Django' || cat === 'Python & Django') return p.technologies.includes('Django') || p.technologies.includes('Python');
          if (cat === 'Frontend') return p.filterCategory === 'Frontend' || p.category.includes('Frontend');
          if (cat === 'Backend') return p.technologies.includes('Django') || p.category.includes('Full Stack') || p.technologies.includes('Python');
          if (cat === 'React') return p.technologies.includes('React.js') || p.technologies.includes('React');
          if (cat === 'Desktop Application') return p.filterCategory === 'Desktop Application' || p.category.includes('Desktop');
          return p.category === cat;
        }).length;
      }
    });
    return counts;
  }, []);

  // Filter projects based on activeCategory and activeTech
  const filteredProjects = useMemo(() => {
    let result = projects;

    if (activeCategory !== 'All') {
      result = result.filter((p) => {
        if (p.categories && p.categories.includes(activeCategory)) return true;
        if (activeCategory === 'Full Stack') return p.filterCategory === 'Full Stack' || p.category.includes('Full Stack');
        if (activeCategory === 'Django' || activeCategory === 'Python & Django') return p.technologies.includes('Django') || p.technologies.includes('Python');
        if (activeCategory === 'Frontend') return p.filterCategory === 'Frontend' || p.category.includes('Frontend');
        if (activeCategory === 'Backend') return p.technologies.includes('Django') || p.category.includes('Full Stack') || p.technologies.includes('Python');
        if (activeCategory === 'React') return p.technologies.includes('React.js') || p.technologies.includes('React');
        if (activeCategory === 'Desktop Application') return p.filterCategory === 'Desktop Application' || p.category.includes('Desktop');
        return p.category === activeCategory;
      });
    }

    if (activeTech !== 'All Tech') {
      result = result.filter((p) =>
        p.technologies.some((t) => t.toLowerCase().includes(activeTech.toLowerCase()))
      );
    }

    return result;
  }, [activeCategory, activeTech]);

  return (
    <main className="py-12 sm:py-20 lg:py-24 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Editorial Masthead */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
          <div className="flex items-center gap-2">
            <Button
              to="/"
              variant="ghost"
              size="sm"
              icon={ArrowLeft}
              iconPosition="left"
              className="p-0 text-xs font-mono"
            >
              Back to Studio
            </Button>
            <span>/</span>
            <span className="text-forest dark:text-earthDark-accent font-semibold">PROJECT ARCHIVE</span>
          </div>

          <EditorialBadge variant="forest" size="sm">
            {projects.length} DOCUMENTED WORKS
          </EditorialBadge>
        </div>

        {/* Section Heading */}
        <div className="mb-12">
          <SectionHeading
            eyebrow="// COMPLETE WORK CATALOGUE"
            badgeText="PRODUCTION & ACADEMIC"
            title="Engineered Applications & Systems"
            subtitle="Explore comprehensive case studies of real web applications, relational schemas, CRUD services, and responsive client interfaces built with Python, Django, SQL, and modern JavaScript."
          />
        </div>

        {/* Category & Tech Filter Controls */}
        <div className="mb-12">
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            counts={categoryCounts}
            techList={popularTechFilters}
            activeTech={activeTech}
            onSelectTech={setActiveTech}
          />
        </div>

        {/* Project List */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              layout="alternating"
            />
          ))}

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center bg-sand/30 dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border rounded-sm p-8">
              <h3 className="font-serif text-2xl font-bold text-charcoal dark:text-earthDark-text">
                No projects matched "{activeCategory}" with "{activeTech}"
              </h3>
              <p className="text-sm text-charcoal/70 dark:text-earthDark-muted mt-2 font-sans">
                Try switching filters to view other projects in the catalog.
              </p>
              <Button
                onClick={() => {
                  setActiveCategory('All');
                  setActiveTech('All Tech');
                }}
                variant="primary"
                size="sm"
                className="mt-5 font-mono text-xs"
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </div>

        {/* Recruiter Callout Banner */}
        <div className="mt-20 p-8 sm:p-12 bg-sand/50 dark:bg-earthDark-surface border-2 border-forest dark:border-earthDark-accent rounded-sm shadow-plate dark:shadow-plate-dark flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block">
              HIRING AN ENGINEERING CANDIDATE?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
              Need a developer who understands both frontend and backend?
            </h3>
            <p className="text-sm text-charcoal/80 dark:text-earthDark-muted max-w-xl font-sans">
              I bring verified experience in Python, Django ORM, REST APIs, and modern responsive UI development. Let's discuss open positions or project requirements.
            </p>
          </div>

          <Button
            onClick={onOpenContact}
            variant="terracotta"
            size="lg"
            className="shrink-0 font-mono text-xs sm:text-sm"
          >
            Initiate Interview / Inquiry
          </Button>
        </div>
      </div>
    </main>
  );
}
