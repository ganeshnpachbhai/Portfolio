import React, { useState, useMemo } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { projects, projectCategories, popularTechFilters } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectFilter from '../components/ProjectFilter';
import Button from '../components/Button';

export default function FeaturedProjects({ limit, showFilter = true, showViewAll = true }) {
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

  // Filter projects based on both category and activeTech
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

    if (limit) {
      return result.slice(0, limit);
    }
    return result;
  }, [activeCategory, activeTech, limit]);

  return (
    <section id="work" className="py-16 sm:py-24 lg:py-32 bg-ivory dark:bg-earthDark-bg border-b border-charcoal/15 dark:border-earthDark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// 02. CURATED PORTFOLIO"
          badgeText="CASE STUDIES & CODE"
          title="Featured Engineering Projects"
          subtitle="A selection of full-stack web platforms, Django CRUD services, and responsive frontend systems built with rigorous attention to detail."
          action={
            showViewAll && limit && (
              <Button
                to="/projects"
                variant="forestOutline"
                size="md"
                icon={ArrowRight}
                className="font-mono text-xs sm:text-sm"
              >
                View Complete Archive ({projects.length})
              </Button>
            )
          }
        />

        {/* Category Filters */}
        {showFilter && (
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            counts={categoryCounts}
            techList={popularTechFilters}
            activeTech={activeTech}
            onSelectTech={setActiveTech}
          />
        )}

        {/* Project Cards - Alternating Editorial Layout */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              layout="alternating"
            />
          ))}

          {filteredProjects.length === 0 && (
            <div className="p-12 text-center bg-sand/30 dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border rounded-sm">
              <p className="font-serif text-xl text-charcoal dark:text-earthDark-text">
                No projects found in this category or technology combination.
              </p>
              <div className="flex items-center justify-center gap-3 mt-4">
                <Button
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveTech('All Tech');
                  }}
                  variant="outline"
                  size="sm"
                  className="font-mono text-xs"
                >
                  Reset All Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA for full catalog */}
        {showViewAll && limit && filteredProjects.length > 0 && (
          <div className="mt-16 pt-8 border-t border-charcoal/15 dark:border-earthDark-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
              Showing {filteredProjects.length} of {projects.length} curated applications.
            </span>
            <Button
              to="/projects"
              variant="primary"
              size="md"
              icon={ArrowRight}
              className="font-mono text-xs sm:text-sm"
            >
              Browse All Projects & Detailed Case Studies
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
