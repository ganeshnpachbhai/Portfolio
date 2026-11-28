import React from 'react';
import { FileDown, Mail, GraduationCap, Compass, BookOpen, Code2, Award, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { educationList } from '../data/experience';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About({ onOpenContact }) {
  useDocumentTitle(
    'About & Philosophy',
    'Learn about Ganesh Pachbhai, a Python Full Stack Developer with an engineering background in Information Technology, clean code principles, and passion for reliable web architecture.'
  );

  return (
    <main className="py-12 sm:py-20 lg:py-24 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Breadcrumb */}
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
          <div className="flex items-center gap-2">
            <span className="text-charcoal/60 dark:text-earthDark-muted/60">INDEX</span>
            <span>/</span>
            <span className="text-forest dark:text-earthDark-accent font-semibold">ABOUT // GANESH PACHBHAI</span>
          </div>

          <EditorialBadge variant="forest" size="sm">
            EDITION: DEV-STUDIO 2026
          </EditorialBadge>
        </div>

        {/* Page Title & Intro */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sand/80 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border rounded-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-terracotta" />
            <span className="font-mono text-xs uppercase tracking-widest font-bold text-forest dark:text-earthDark-accent">
              BIOGRAPHY & BACKGROUND
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal dark:text-earthDark-text tracking-tight">
            A little about me.
          </h1>

          <p className="mt-4 text-xl sm:text-2xl text-forest dark:text-earthDark-accent font-serif italic max-w-3xl leading-relaxed">
            "{siteConfig.aboutIntro}"
          </p>
        </div>

        {/* Narrative & Visual Specimen Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Left Column: Editorial Portrait & Quick Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-sand/70 dark:bg-earthDark-surface p-5 rounded-sm border-2 border-forest dark:border-earthDark-accent shadow-plate dark:shadow-plate-dark">
              <div className="flex items-center justify-between font-mono text-[10px] text-charcoal/70 dark:text-earthDark-muted pb-3 mb-4 border-b border-charcoal/15 dark:border-earthDark-border">
                <span className="font-bold text-forest dark:text-earthDark-accent uppercase">SUBJECT SPECIMEN // GANESH.DEV</span>
                <span>NAGPUR, INDIA</span>
              </div>

              <div className="aspect-[4/5] overflow-hidden rounded-sm border border-charcoal/20 dark:border-earthDark-border bg-ivory dark:bg-earthDark-card mb-5">
                <img
                  src={siteConfig.profileImage}
                  alt="Ganesh Pachbhai - Python Full Stack Developer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-2.5 bg-ivory dark:bg-earthDark-card rounded-sm border border-charcoal/10 dark:border-earthDark-border flex justify-between">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Role Title:</span>
                  <span className="font-bold text-forest dark:text-earthDark-accent">Python Full Stack Dev</span>
                </div>
                <div className="p-2.5 bg-ivory dark:bg-earthDark-card rounded-sm border border-charcoal/10 dark:border-earthDark-border flex justify-between">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Degree:</span>
                  <span className="font-bold text-charcoal dark:text-earthDark-text">B.Tech Graduate (CGPA 7.56)</span>
                </div>
                <div className="p-2.5 bg-ivory dark:bg-earthDark-card rounded-sm border border-charcoal/10 dark:border-earthDark-border flex justify-between">
                  <span className="text-charcoal/60 dark:text-earthDark-muted/60">Contact:</span>
                  <span className="font-bold text-charcoal dark:text-earthDark-text select-all">{siteConfig.email}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-charcoal/15 dark:border-earthDark-border flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    href={siteConfig.resumeUrl}
                    download="Ganesh_Pachbhai_Resume.pdf"
                    variant="primary"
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
                    variant="secondary"
                    size="sm"
                    icon={ExternalLink}
                    className="w-full justify-center font-mono text-xs"
                  >
                    View in Tab
                  </Button>
                </div>

                <Button
                  onClick={onOpenContact}
                  variant="terracotta"
                  size="md"
                  icon={Mail}
                  className="w-full justify-center font-mono text-xs"
                >
                  Direct Email Dispatch
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Journey, Philosophy, and Interests */}
          <div className="lg:col-span-7 space-y-10">
            {/* Story & Philosophy */}
            <section className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block">
                01 // BACKGROUND & MOTIVATION
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Software Built on Reliability & Clarity
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                <p>
                  I'm a full-stack developer with a core passion for building dependable web applications using Python, Django, SQL, and modern frontend tools. My interest in technology started with understanding how computers process structured logic, which evolved into developing real-world database-driven applications.
                </p>
                <p>
                  {siteConfig.aboutPhilosophy}
                </p>
                <p>
                  As a B.Tech Information Technology graduate from Dr. Babasaheb Ambedkar Technological University and Ex-Technical Head of the student forum TechnorIThm, combined with practical internships at Saiket Systems and Crescentweb Technology, I've cultivated the habit of testing edge cases, respecting design systems, and writing code that other developers can readily read, maintain, and build upon.
                </p>
              </div>
            </section>

            {/* Development Philosophy */}
            <section className="space-y-4 pt-6 border-t border-charcoal/15 dark:border-earthDark-border">
              <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block">
                02 // DEVELOPMENT PHILOSOPHY
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Principles Guiding My Engineering Work
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-sand/40 dark:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                  <h3 className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent mb-1">
                    Functionality First
                  </h3>
                  <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                    A beautiful interface is meaningless if the underlying data flow is brittle. I ensure solid data models, schema constraints, and clear HTTP error handling first.
                  </p>
                </div>

                <div className="p-4 bg-sand/40 dark:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                  <h3 className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent mb-1">
                    Clean, Predictable APIs
                  </h3>
                  <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                    Endpoints should be intuitive, idempotent where appropriate, and adhere strictly to RESTful resource conventions with clear JSON schemas.
                  </p>
                </div>

                <div className="p-4 bg-sand/40 dark:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                  <h3 className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent mb-1">
                    Responsive Empathy
                  </h3>
                  <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                    Users interact with web applications across diverse devices and viewports. Interfaces must remain legible, tap-friendly, and accessible on mobile and desktop alike.
                  </p>
                </div>

                <div className="p-4 bg-sand/40 dark:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border rounded-sm">
                  <h3 className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent mb-1">
                    Continuous Learning
                  </h3>
                  <p className="text-xs text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                    Technology evolves rapidly. I actively expand my knowledge into modern React paradigms, Docker containerization, and advanced Django performance tuning.
                  </p>
                </div>
              </div>
            </section>

            {/* Career Interests */}
            <section className="space-y-4 pt-6 border-t border-charcoal/15 dark:border-earthDark-border">
              <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block">
                03 // CAREER INTERESTS & TARGET ROLES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Where I Seek to Contribute
              </h2>

              <ul className="space-y-3 font-sans text-sm text-charcoal/85 dark:text-earthDark-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest dark:text-earthDark-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-charcoal dark:text-earthDark-text">Python / Django Backend Roles:</strong> Developing robust REST APIs, architecting ORM queries, managing database schemas, and securing user authentication flows.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest dark:text-earthDark-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-charcoal dark:text-earthDark-text">Full Stack Web Developer Positions:</strong> Building complete features end-to-end, connecting responsive React/HTML interfaces with Python server applications.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest dark:text-earthDark-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-charcoal dark:text-earthDark-text">Product Engineering Teams:</strong> Collaborating within agile sprint teams, writing tests, reviewing code, and shipping customer-focused software.
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>

        {/* Education Timeline / Cards Section */}
        <div className="pt-12 border-t border-charcoal/15 dark:border-earthDark-border mb-20">
          <SectionHeading
            eyebrow="// 04. ACADEMIC FOUNDATION"
            badgeText="VERIFIED DEGREES"
            title="Education & Academic Background"
            subtitle="B.Tech graduate in Information Technology paired with rigorous foundational sciences."
          />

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
                  <span className="text-charcoal/60 dark:text-earthDark-muted/70">Academic Standing:</span>
                  <span className="font-bold text-forest dark:text-earthDark-accent bg-ivory dark:bg-earthDark-card px-3 py-1 rounded-sm border border-charcoal/10 dark:border-earthDark-border">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text rounded-sm shadow-plate dark:shadow-plate-dark border border-forest-light dark:border-earthDark-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard font-bold block">
              READY TO WORK TOGETHER?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Let's build reliable software together.
            </h3>
            <p className="text-sm text-ivory/80 dark:text-earthDark-muted max-w-xl font-sans">
              Have questions about my technical background, projects, or availability? Reach out today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={siteConfig.resumeUrl}
              download="Ganesh_Pachbhai_Resume.pdf"
              variant="secondary"
              size="md"
              icon={FileDown}
              className="font-mono text-xs"
            >
              Get Resume PDF
            </Button>
            <Button
              onClick={onOpenContact}
              variant="terracotta"
              size="md"
              icon={Mail}
              className="font-mono text-xs"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
