import React from 'react';
import { FileDown, Briefcase, GraduationCap, Trophy, Award, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { experiences, educationList, achievementsList } from '../data/experience';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/SectionHeading';
import Timeline from '../components/Timeline';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Experience({ onOpenContact }) {
  useDocumentTitle(
    'Experience & Honors',
    'Review Ganesh Pachbhai’s professional experience, frontend internships at Saiket Systems & Crescentweb Technology, B.Tech education, and achievements.'
  );

  const certification = achievementsList.find((a) => a.id === 'kiran-academy-cert');
  const honors = achievementsList.filter((a) => a.id !== 'kiran-academy-cert');

  return (
    <main className="py-12 sm:py-20 lg:py-24 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
          <div className="flex items-center gap-2">
            <span className="text-charcoal/60 dark:text-earthDark-muted/60">INDEX</span>
            <span>/</span>
            <span className="text-forest dark:text-earthDark-accent font-semibold">EXPERIENCE & HONORS</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.resumeUrl}
              download="Ganesh_Pachbhai_Resume.pdf"
              className="text-forest dark:text-earthDark-accent hover:underline inline-flex items-center gap-1 font-mono text-xs"
            >
              <FileDown className="w-3.5 h-3.5" /> Download PDF
            </a>
            <span className="text-charcoal/30 dark:text-earthDark-border">•</span>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal/70 dark:text-earthDark-muted hover:text-forest dark:hover:text-earthDark-accent hover:underline inline-flex items-center gap-1 font-mono text-xs"
            >
              View Tab <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Page Heading */}
        <div className="mb-14">
          <SectionHeading
            eyebrow="// TRACK RECORD & MILESTONES"
            badgeText="VERIFIED HISTORY"
            title="Professional Experience, Education & Honors"
            subtitle="A transparent record of hands-on frontend internships, academic achievements in Information Technology, competitive presentation awards, and full-stack certifications."
          />
        </div>

        {/* Section 1: Professional Internships */}
        <section className="mb-20 sm:mb-28">
          <div className="flex items-center gap-3 pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border">
            <div className="w-8 h-8 rounded-sm bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold block">
                PART 01 // INDUSTRY PRACTICE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Frontend Development Internships
              </h2>
            </div>
          </div>

          <div className="max-w-4xl">
            <Timeline experiences={experiences} />
          </div>
        </section>

        {/* Section 2: Education */}
        <section className="mb-20 sm:mb-28">
          <div className="flex items-center gap-3 pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border">
            <div className="w-8 h-8 rounded-sm bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold block">
                PART 02 // ACADEMIC RIGOR
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Formal Education
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationList.map((edu) => (
              <div
                key={edu.id}
                className="bg-sand/40 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border p-6 sm:p-8 rounded-sm shadow-sm hover:border-forest/40 dark:hover:border-earthDark-accent transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs">
                    <span className="text-terracotta font-semibold uppercase">{edu.highlight}</span>
                    <span className="text-charcoal/70 dark:text-earthDark-muted">{edu.period}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-charcoal dark:text-earthDark-text mb-1">
                    {edu.degree}
                  </h3>
                  <h4 className="font-mono text-sm font-semibold text-forest dark:text-earthDark-accent mb-2">
                    {edu.field}
                  </h4>
                  <p className="text-xs font-mono text-charcoal/60 dark:text-earthDark-muted/80 mb-4">
                    {edu.institution}
                  </p>

                  <p className="text-sm text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans mb-6">
                    {edu.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal/15 dark:border-earthDark-border flex items-center justify-between font-mono text-xs">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/70">Official Score / Result:</span>
                  <span className="font-bold text-forest dark:text-earthDark-accent bg-ivory dark:bg-earthDark-card px-3 py-1 rounded-sm border border-charcoal/10 dark:border-earthDark-border">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Honors & Achievements */}
        <section className="mb-20 sm:mb-28">
          <div className="flex items-center gap-3 pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border">
            <div className="w-8 h-8 rounded-sm bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold block">
                PART 03 // COMPETITIVE EXCELLENCE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Leadership, Hackathons & Awards
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {honors.map((item) => (
              <div
                key={item.id}
                className="bg-sand/30 dark:bg-earthDark-surface/90 border border-charcoal/15 dark:border-earthDark-border p-6 rounded-sm shadow-xs hover:border-forest/40 dark:hover:border-earthDark-accent hover:bg-sand/50 dark:hover:bg-earthDark-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] text-terracotta uppercase tracking-wider font-semibold">
                      {item.organization}
                    </span>
                    <EditorialBadge variant="mustard" size="sm">
                      {item.highlight}
                    </EditorialBadge>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-charcoal dark:text-earthDark-text mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-charcoal/10 dark:border-earthDark-border font-mono text-[10px] text-charcoal/50 dark:text-earthDark-muted/60 flex justify-between">
                  <span>CATEGORY: {item.category.toUpperCase()}</span>
                  <span>VERIFIED RECORD</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Professional Certification */}
        {certification && (
          <section className="mb-20">
            <div className="flex items-center gap-3 pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border">
              <div className="w-8 h-8 rounded-sm bg-terracotta text-ivory flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta font-bold block">
                  PART 04 // PROFESSIONAL CREDENTIALS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                  Full Stack Development Certification
                </h2>
              </div>
            </div>

            <div className="bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text p-8 rounded-sm border border-forest-light dark:border-earthDark-border shadow-plate dark:shadow-plate-dark">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-mustard dark:bg-earthDark-mustard" />
                    <span className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard font-semibold">
                      CREDENTIAL ARCHIVE
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory dark:text-earthDark-text">
                    {certification.title}
                  </h3>
                  <h4 className="font-mono text-sm text-mustard dark:text-earthDark-mustard font-semibold">
                    Issuing Authority: {certification.organization}
                  </h4>
                  <p className="text-sm text-ivory/80 dark:text-earthDark-muted leading-relaxed font-sans">
                    {certification.description}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-forest-dark/80 dark:bg-earthDark-card rounded-sm border border-ivory/15 dark:border-earthDark-border space-y-3 text-center">
                  <Award className="w-12 h-12 text-mustard dark:text-earthDark-mustard" />
                  <span className="font-mono text-xs text-ivory/90 dark:text-earthDark-text font-bold uppercase tracking-wider">
                    Full Stack Competency
                  </span>
                  <span className="font-mono text-[10px] text-ivory/60 dark:text-earthDark-muted/80">
                    PYTHON • DJANGO • SQL • REST • FRONTEND
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 bg-sand/60 dark:bg-earthDark-surface border-2 border-forest dark:border-earthDark-accent rounded-sm shadow-plate dark:shadow-plate-dark flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block">
              OFFICIAL VERIFICATION
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
              Download the official resume document.
            </h3>
            <p className="text-sm text-charcoal/80 dark:text-earthDark-muted max-w-xl font-sans">
              Contains exhaustive contact records, project breakdowns, academic percentages, and references.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={siteConfig.resumeUrl}
              download="Ganesh_Pachbhai_Resume.pdf"
              variant="primary"
              size="lg"
              icon={FileDown}
              className="font-mono text-xs sm:text-sm"
            >
              Download PDF Resume
            </Button>
            <Button
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              icon={ExternalLink}
              className="font-mono text-xs sm:text-sm hidden sm:inline-flex"
            >
              View in Tab
            </Button>
            <Button
              onClick={onOpenContact}
              variant="terracotta"
              size="lg"
              className="font-mono text-xs sm:text-sm"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
