import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, CheckCircle, GraduationCap, Compass, BookOpen, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { educationList } from '../data/experience';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';

export default function AboutPreview() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-ivory dark:bg-earthDark-bg border-b border-charcoal/15 dark:border-earthDark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// 04. PROFESSIONAL IDENTITY"
          badgeText="BIOGRAPHY & ETHOS"
          title="A Little About Me"
          subtitle={siteConfig.aboutIntro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Portrait & Studio Specimen */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-sand/60 dark:bg-earthDark-surface p-5 rounded-sm border border-charcoal/20 dark:border-earthDark-border shadow-plate dark:shadow-plate-dark">
              <div className="flex items-center justify-between font-mono text-[11px] text-charcoal/70 dark:text-earthDark-muted pb-3 mb-4 border-b border-charcoal/15 dark:border-earthDark-border">
                <span className="font-semibold text-forest dark:text-earthDark-accent">DEVELOPER PROFILE</span>
                <span>VOL. 26 // IT-GRAD</span>
              </div>

              <div className="aspect-[4/5] overflow-hidden rounded-sm border border-charcoal/20 dark:border-earthDark-border bg-ivory dark:bg-earthDark-card mb-4">
                <img
                  src={siteConfig.profileImage}
                  alt="Ganesh Pachbhai - Python Full Stack Developer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="bg-ivory dark:bg-earthDark-card p-4 rounded-sm border border-charcoal/15 dark:border-earthDark-border space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Primary Focus:</span>
                  <span className="font-bold text-forest dark:text-earthDark-accent">Python & Django Stack</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Education:</span>
                  <span className="font-bold text-charcoal dark:text-earthDark-text">B.Tech Graduate (CGPA 7.56)</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Location:</span>
                  <span className="font-bold text-charcoal dark:text-earthDark-text">{siteConfig.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-charcoal/90 dark:text-earthDark-muted leading-relaxed font-sans">
              <p>
                My journey into software development is driven by curiosity about how robust backend logic connects with intuitive frontend interfaces to solve real problems.
              </p>
              <p className="text-charcoal-muted dark:text-earthDark-muted/80">
                {siteConfig.aboutPhilosophy}
              </p>
              <p className="text-charcoal-muted dark:text-earthDark-muted/80">
                Having completed two internships focused on responsive frontend engineering alongside comprehensive full-stack training, I've developed a pragmatic perspective on writing clean, readable code and delivering on real product requirements.
              </p>
            </div>

            {/* Quick Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-sand/40 dark:bg-earthDark-card/70 border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                <div className="flex items-center gap-2 text-forest dark:text-earthDark-accent font-mono text-xs font-bold uppercase mb-1">
                  <Compass className="w-4 h-4 text-terracotta" /> Career Interests
                </div>
                <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed">
                  Python Backend Engineering, Django Web Applications, REST API Development, and Scalable Full Stack Product Roles.
                </p>
              </div>

              <div className="p-4 bg-sand/40 dark:bg-earthDark-card/70 border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                <div className="flex items-center gap-2 text-forest dark:text-earthDark-accent font-mono text-xs font-bold uppercase mb-1">
                  <GraduationCap className="w-4 h-4 text-forest dark:text-earthDark-accent" /> Academic Rigor
                </div>
                <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed">
                  B.Tech Graduate in Information Technology from Dr. Babasaheb Ambedkar Technological University with strong foundational computer science grounding.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-charcoal/15 dark:border-earthDark-border">
              <Button
                to="/about"
                variant="primary"
                size="md"
                icon={ArrowRight}
                className="font-mono text-xs sm:text-sm"
              >
                Read Full Story & Philosophy
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                download="Ganesh_Pachbhai_Resume.pdf"
                variant="secondary"
                size="md"
                icon={FileDown}
                className="font-mono text-xs sm:text-sm"
              >
                Download Resume (PDF)
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="md"
                icon={ExternalLink}
                className="font-mono text-xs sm:text-sm hidden sm:inline-flex"
              >
                View Tab
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
