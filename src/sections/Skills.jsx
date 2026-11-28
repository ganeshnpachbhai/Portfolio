import React from 'react';
import { skillCategories } from '../data/skills';
import SectionHeading from '../components/SectionHeading';
import SkillGroup from '../components/SkillGroup';
import { ShieldCheck, Cpu, Database, Layout } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-32 bg-sand/20 dark:bg-earthDark-bg/60 border-b border-charcoal/15 dark:border-earthDark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// 03. TECHNICAL PROFICIENCY"
          badgeText="HANDS-ON TOOLKIT"
          title="Skills & Technologies"
          subtitle="Honest, battle-tested technologies applied across real full-stack web projects, academic coursework, and corporate internships. Cross-referenced with the exact projects where they were utilized."
        />

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, idx) => (
            <SkillGroup
              key={category.id}
              category={category}
              index={idx}
            />
          ))}
        </div>

        {/* Editorial Architecture Manifesto Card */}
        <div className="mt-12 p-6 sm:p-8 bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text border border-forest-light dark:border-earthDark-border rounded-sm shadow-plate dark:shadow-plate-dark">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard block">
                DEVELOPMENT PRINCIPLES // ENGINEERING CODE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory dark:text-earthDark-text">
                Disciplined Architecture & Maintainability
              </h3>
              <p className="text-sm text-ivory/80 dark:text-earthDark-muted leading-relaxed font-sans">
                My workflow is grounded in the separation of concerns: structured relational database schemas, cleanly decoupled Django MVT and RESTful APIs, and accessible, responsive user interfaces that adapt effortlessly across viewports.
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-3 text-center font-mono text-xs">
              <div className="p-3 bg-forest-dark/80 dark:bg-earthDark-card rounded-sm border border-ivory/10 dark:border-earthDark-border">
                <span className="block text-mustard dark:text-earthDark-mustard font-bold text-lg">MVT / REST</span>
                <span className="text-ivory/70 dark:text-earthDark-muted text-[10px]">API Architecture</span>
              </div>
              <div className="p-3 bg-forest-dark/80 dark:bg-earthDark-card rounded-sm border border-ivory/10 dark:border-earthDark-border">
                <span className="block text-mustard dark:text-earthDark-mustard font-bold text-lg">ACID</span>
                <span className="text-ivory/70 dark:text-earthDark-muted text-[10px]">Relational Integrity</span>
              </div>
              <div className="p-3 bg-forest-dark/80 dark:bg-earthDark-card rounded-sm border border-ivory/10 dark:border-earthDark-border">
                <span className="block text-mustard dark:text-earthDark-mustard font-bold text-lg">Mobile 1st</span>
                <span className="text-ivory/70 dark:text-earthDark-muted text-[10px]">Responsive Design</span>
              </div>
              <div className="p-3 bg-forest-dark/80 dark:bg-earthDark-card rounded-sm border border-ivory/10 dark:border-earthDark-border">
                <span className="block text-mustard dark:text-earthDark-mustard font-bold text-lg">Git / CI</span>
                <span className="text-ivory/70 dark:text-earthDark-muted text-[10px]">Version Control</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
