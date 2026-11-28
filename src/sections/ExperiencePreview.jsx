import React from 'react';
import { ArrowRight, Trophy, Award, GraduationCap } from 'lucide-react';
import { experiences, achievementsList, educationList } from '../data/experience';
import SectionHeading from '../components/SectionHeading';
import Timeline from '../components/Timeline';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';

export default function ExperiencePreview() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-sand/30 dark:bg-earthDark-bg border-b border-charcoal/15 dark:border-earthDark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// 05. CAREER TRACK & HONORS"
          badgeText="WORK & MILESTONES"
          title="Practical Experience & Milestones"
          subtitle="Verifiable industry internships, academic honors, and student leadership roles shaping a disciplined full-stack engineering work ethic."
          action={
            <Button
              to="/experience"
              variant="forestOutline"
              size="md"
              icon={ArrowRight}
              className="font-mono text-xs sm:text-sm"
            >
              View Full History & Honors
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Internship Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold">
              <span>// PROFESSIONAL INTERNSHIPS</span>
              <div className="h-px flex-1 bg-charcoal/15 dark:bg-earthDark-border" />
            </div>

            <Timeline experiences={experiences} />
          </div>

          {/* Right Column: Achievements & Academic Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold">
              <span>// NOTABLE ACHIEVEMENTS</span>
              <div className="h-px flex-1 bg-charcoal/15 dark:bg-earthDark-border" />
            </div>

            <div className="space-y-4">
              {achievementsList.slice(0, 4).map((ach) => (
                <div
                  key={ach.id}
                  className="bg-ivory dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border p-5 rounded-sm shadow-xs hover:border-forest/40 dark:hover:border-earthDark-accent transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] text-terracotta uppercase tracking-wider font-semibold">
                      {ach.organization}
                    </span>
                    <EditorialBadge variant="mustard" size="sm">
                      {ach.highlight}
                    </EditorialBadge>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-charcoal dark:text-earthDark-text mb-1">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-charcoal/70 dark:text-earthDark-muted leading-relaxed font-sans">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Education Highlight Box */}
            <div className="p-5 bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text rounded-sm border border-forest-light dark:border-earthDark-border shadow-plate-sm dark:shadow-plate-sm-dark">
              <div className="flex items-center gap-2 font-mono text-xs text-mustard dark:text-earthDark-mustard uppercase tracking-wider mb-2 font-semibold">
                <GraduationCap className="w-4 h-4" /> Degree Background
              </div>
              <h4 className="font-serif text-lg font-bold">
                B.Tech Graduate in Information Technology
              </h4>
              <p className="font-mono text-xs text-ivory/80 dark:text-earthDark-muted mt-1">
                Dr. Babasaheb Ambedkar Technological University (CGPA: 7.56)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
