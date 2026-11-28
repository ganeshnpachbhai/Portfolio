import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  Calendar,
  Layers,
  Code,
  AlertCircle,
  Sparkles,
  Maximize2,
  X,
  ArrowRight,
  Terminal,
  UserCheck,
  Users,
  Database,
  ShieldCheck,
  Wrench
} from 'lucide-react';
import { projects } from '../data/projects';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';
import ProjectCard from '../components/ProjectCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ProjectDetails({ onOpenContact }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);

  // Find project by slug
  const project = projects.find((p) => p.slug === slug);

  useDocumentTitle(
    project ? `${project.title} — Case Study` : 'Project Not Found',
    project ? project.description : ''
  );

  if (!project) {
    return (
      <main className="py-24 sm:py-32 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <EditorialBadge variant="terracotta" size="md">
            404 // CASE STUDY NOT FOUND
          </EditorialBadge>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal dark:text-earthDark-text">
            Project Case Study Unavailable
          </h1>
          <p className="text-base text-charcoal/70 dark:text-earthDark-muted font-sans">
            The project requested with slug "{slug}" does not exist in our catalog archives.
          </p>
          <Button
            to="/projects"
            variant="primary"
            size="md"
            icon={ArrowLeft}
            iconPosition="left"
            className="font-mono text-xs"
          >
            Return to Work Catalogue
          </Button>
        </div>
      </main>
    );
  }

  // Find related projects (other projects excluding current)
  const relatedProjects = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <main className="py-10 sm:py-16 lg:py-20 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
      {/* Top Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center justify-between pb-4 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
          <div className="flex items-center gap-2">
            <Link
              to="/projects"
              className="hover:text-forest dark:hover:text-earthDark-accent transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Work Catalogue
            </Link>
            <span>/</span>
            <span className="text-forest dark:text-earthDark-accent font-semibold">{project.title}</span>
          </div>

          <EditorialBadge variant="forest" size="sm">
            {project.status}
          </EditorialBadge>
        </div>
      </div>

      {/* Hero Header Article Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="space-y-6">
          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-2">
            <EditorialBadge variant="forest" size="sm">
              {project.category}
            </EditorialBadge>
            <EditorialBadge variant="default" size="sm">
              {project.year}
            </EditorialBadge>
            {project.featured && (
              <EditorialBadge variant="terracotta" size="sm">
                FEATURED WORK
              </EditorialBadge>
            )}
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-charcoal dark:text-earthDark-text tracking-tight leading-[1.1]">
            {project.title}
          </h1>

          {/* Introduction / Tagline */}
          <p className="text-lg sm:text-2xl text-forest/90 dark:text-earthDark-accent font-serif italic max-w-3xl leading-relaxed">
            "{project.tagline}"
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans max-w-4xl">
            {project.description}
          </p>

          {/* Action Links Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                variant="terracotta"
                size="md"
                icon={ExternalLink}
                className="font-mono text-xs sm:text-sm"
              >
                Launch Live Deployment
              </Button>
            )}

            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                variant="secondary"
                size="md"
                icon={Github}
                className="font-mono text-xs sm:text-sm"
              >
                Inspect Source Code
              </Button>
            )}

            <Button
              onClick={onOpenContact}
              variant="outline"
              size="md"
              className="font-mono text-xs sm:text-sm"
            >
              Inquire About This Work
            </Button>
          </div>
        </div>

        {/* Project Metrics / Tech Bar */}
        <div className="mt-10 p-6 bg-sand/60 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border rounded-sm shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
          <div>
            <span className="block text-charcoal/50 dark:text-earthDark-muted/60 text-[10px] uppercase tracking-wider mb-1">
              CATEGORY / DOMAIN
            </span>
            <span className="font-bold text-charcoal dark:text-earthDark-text text-sm">{project.category}</span>
          </div>
          <div>
            <span className="block text-charcoal/50 dark:text-earthDark-muted/60 text-[10px] uppercase tracking-wider mb-1">
              CORE ENGINE
            </span>
            <span className="font-bold text-forest dark:text-earthDark-accent text-sm">
              {project.technologies.slice(0, 2).join(' + ')}
            </span>
          </div>
          <div>
            <span className="block text-charcoal/50 dark:text-earthDark-muted/60 text-[10px] uppercase tracking-wider mb-1">
              STATUS
            </span>
            <span className="font-bold text-charcoal dark:text-earthDark-text text-sm">{project.status}</span>
          </div>
          <div>
            <span className="block text-charcoal/50 dark:text-earthDark-muted/60 text-[10px] uppercase tracking-wider mb-1">
              RELEASE YEAR
            </span>
            <span className="font-bold text-charcoal dark:text-earthDark-text text-sm">{project.year}</span>
          </div>
        </div>
      </header>

      {/* Main Cover Image or Typographic Composition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="rounded-sm border-2 border-forest dark:border-earthDark-accent overflow-hidden bg-ivory dark:bg-earthDark-card shadow-plate dark:shadow-plate-dark">
          {project.coverImage ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-ivory dark:bg-earthDark-card">
              <img
                src={project.coverImage}
                alt={`${project.title} - Main Interface Cover`}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-3 left-3 bg-forest/90 dark:bg-earthDark-bg/90 text-ivory dark:text-earthDark-text text-xs font-mono px-3 py-1.5 rounded-sm border border-forest-light dark:border-earthDark-border">
                PRIMARY INTERFACE SPECIMEN // {project.title.toUpperCase()}
              </div>
            </div>
          ) : (
            <div className="p-10 sm:p-16 bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text flex flex-col justify-between min-h-[360px] relative">
              <div className="flex items-center justify-between border-b border-ivory/20 dark:border-earthDark-border pb-4 font-mono text-xs text-mustard dark:text-earthDark-mustard">
                <span>PROJECT DOSSIER // TECHNICAL ARCHITECTURE</span>
                <span>VOL. 26</span>
              </div>
              <div className="my-auto py-8">
                <span className="font-mono text-xs text-sage dark:text-earthDark-accent tracking-wider uppercase block mb-2 font-semibold">
                  {project.category}
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory dark:text-earthDark-text mb-4">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-ivory/80 dark:text-earthDark-muted max-w-2xl font-sans">
                  {project.tagline}
                </p>
              </div>
              <div className="pt-4 border-t border-ivory/20 dark:border-earthDark-border flex flex-wrap items-center gap-2 font-mono text-xs text-ivory/70 dark:text-earthDark-muted">
                <span>ENGINEERED WITH:</span>
                {project.technologies.map((t) => (
                  <span key={t} className="bg-forest-dark dark:bg-earthDark-card px-2 py-0.5 rounded-sm text-mustard dark:text-earthDark-mustard border border-ivory/10 dark:border-earthDark-border">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Narrative Editorial Body: Overview, Problem, Solution, Roles, Schema */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Dossier Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                <span className="w-2 h-2 rounded-full bg-forest dark:bg-earthDark-accent" />
                <span>01 // ARCHITECTURAL OVERVIEW</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Project Overview & Intent
              </h2>
              <p className="text-base sm:text-lg text-charcoal/85 dark:text-earthDark-muted leading-relaxed font-sans">
                {project.overview}
              </p>
            </section>

            {/* Recruiter Callout: My Contribution */}
            {project.myContribution && (
              <div className="p-6 bg-sand/50 dark:bg-earthDark-surface border-2 border-forest/30 dark:border-earthDark-accent/40 rounded-sm space-y-2.5 shadow-sm">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold">
                  <UserCheck className="w-4 h-4 text-terracotta" />
                  <span>My Engineering Contribution</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal dark:text-earthDark-text">
                  Direct Architecture & Code Ownership
                </h3>
                <p className="text-sm text-charcoal/85 dark:text-earthDark-muted leading-relaxed font-sans">
                  {project.myContribution}
                </p>
              </div>
            )}

            {/* Problem Statement & Solution Cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Problem */}
              <div className="p-6 bg-sand/40 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border rounded-sm space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-terracotta font-bold">
                  <AlertCircle className="w-4 h-4 text-terracotta" />
                  <span>The Challenge & Problem</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal dark:text-earthDark-text">
                  Identified Bottlenecks
                </h3>
                <p className="text-sm text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                  {project.problemStatement}
                </p>
              </div>

              {/* Solution */}
              <div className="p-6 bg-ivory dark:bg-earthDark-card border-2 border-forest/30 dark:border-earthDark-accent/40 rounded-sm space-y-3 shadow-sm">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-forest dark:text-earthDark-accent font-bold">
                  <CheckCircle2 className="w-4 h-4 text-forest dark:text-earthDark-accent" />
                  <span>Engineered Solution</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal dark:text-earthDark-text">
                  Technical Resolution
                </h3>
                <p className="text-sm text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                  {project.solution}
                </p>
              </div>
            </section>

            {/* Detailed User Roles & Access Control (When Present, e.g. WorkWave) */}
            {project.userRoles && project.userRoles.length > 0 && (
              <section className="space-y-6 pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                  <Users className="w-4 h-4" />
                  <span>02 // USER ROLES & ACCESS CONTROL</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                  Role-Based Authorization Architecture
                </h2>

                <div className="space-y-3.5">
                  {project.userRoles.map((roleObj, rIdx) => (
                    <div
                      key={rIdx}
                      className="p-4 bg-sand/30 dark:bg-earthDark-surface/90 border border-charcoal/15 dark:border-earthDark-border rounded-sm"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-terracotta" />
                          {roleObj.role}
                        </span>
                        <EditorialBadge variant="default" size="sm">
                          ACCESS TIER
                        </EditorialBadge>
                      </div>
                      <p className="text-xs sm:text-sm text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                        {roleObj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Core Features */}
            <section className="space-y-6 pt-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                <span className="w-2 h-2 rounded-full bg-forest dark:bg-earthDark-accent" />
                <span>03 // CAPABILITIES & FEATURES</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                Main System Features
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 bg-sand/30 dark:bg-earthDark-surface/70 border border-charcoal/15 dark:border-earthDark-border rounded-sm flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg text-xs font-mono flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      {fIdx + 1}
                    </span>
                    <span className="text-sm text-charcoal/85 dark:text-earthDark-muted leading-relaxed font-sans">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Database Structure & Schema Models (When Present) */}
            {project.databaseStructure && project.databaseStructure.length > 0 && (
              <section className="space-y-6 pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                  <Database className="w-4 h-4" />
                  <span>04 // RELATIONAL DATA MODEL</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                  Database Structure & Schema Design
                </h2>

                <div className="space-y-3.5">
                  {project.databaseStructure.map((schema, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4.5 bg-ivory dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border rounded-sm shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-charcoal/10 dark:border-earthDark-border font-mono text-xs">
                        <span className="font-bold text-forest dark:text-earthDark-accent text-sm">
                          class {schema.model}(models.Model)
                        </span>
                        <span className="text-[10px] text-terracotta uppercase tracking-wider font-semibold">
                          DJANGO ORM MODEL
                        </span>
                      </div>
                      <div className="text-xs font-mono text-charcoal/70 dark:text-earthDark-muted mb-2 bg-sand/40 dark:bg-earthDark-surface p-2 rounded-xs overflow-x-auto">
                        <span className="text-charcoal/50 dark:text-earthDark-muted/50">Fields: </span>{schema.fields}
                      </div>
                      <p className="text-xs text-charcoal/80 dark:text-earthDark-muted font-sans leading-relaxed">
                        {schema.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Technical Implementation */}
            {project.technicalImplementation && project.technicalImplementation.length > 0 && (
              <section className="space-y-6 pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                  <Terminal className="w-4 h-4" />
                  <span>05 // UNDER THE HOOD</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                  Technical Implementation Details
                </h2>

                <div className="space-y-4">
                  {project.technicalImplementation.map((impl, iIdx) => (
                    <div
                      key={iIdx}
                      className="p-5 bg-ivory dark:bg-earthDark-card border border-charcoal/15 dark:border-earthDark-border rounded-sm shadow-xs"
                    >
                      <h3 className="font-mono text-sm font-bold text-forest dark:text-earthDark-accent mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                        {impl.title}
                      </h3>
                      <p className="text-sm text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                        {impl.details}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Structured Challenges Faced & Solutions Implemented */}
            {project.challengesAndSolutions && project.challengesAndSolutions.length > 0 && (
              <section className="space-y-6 pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold">
                  <Wrench className="w-4 h-4" />
                  <span>06 // PROBLEM-SOLVING & RESOLUTIONS</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
                  Engineering Challenges & Solutions
                </h2>

                <div className="space-y-4">
                  {project.challengesAndSolutions.map((item, csIdx) => (
                    <div
                      key={csIdx}
                      className="p-5 bg-sand/30 dark:bg-earthDark-surface border border-charcoal/15 dark:border-earthDark-border rounded-sm space-y-2.5"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-mono text-xs font-bold text-terracotta uppercase shrink-0 pt-0.5">
                          Challenge:
                        </span>
                        <h3 className="font-serif text-base font-bold text-charcoal dark:text-earthDark-text">
                          {item.challenge}
                        </h3>
                      </div>
                      <div className="flex items-start gap-2 pl-2 border-l-2 border-forest dark:border-earthDark-accent">
                        <span className="font-mono text-xs font-bold text-forest dark:text-earthDark-accent uppercase shrink-0 pt-0.5">
                          Resolution:
                        </span>
                        <p className="text-xs sm:text-sm text-charcoal/80 dark:text-earthDark-muted leading-relaxed font-sans">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar: Stack Specs & Quick Links */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-6">
              {/* Technology Stack Box */}
              <div className="p-6 bg-sand/50 dark:bg-earthDark-surface border border-charcoal/20 dark:border-earthDark-border rounded-sm shadow-plate-sm dark:shadow-plate-sm-dark space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs">
                  <span className="font-bold text-forest dark:text-earthDark-accent uppercase">TECH STACK MATRIX</span>
                  <span className="dark:text-earthDark-muted">{project.technologies.length} TOOLS</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border text-charcoal dark:text-earthDark-text font-medium rounded-sm shadow-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-charcoal/70 dark:text-earthDark-muted pt-2 font-sans leading-relaxed border-t border-charcoal/10 dark:border-earthDark-border">
                  Carefully chosen libraries and tools to balance execution speed, database integrity, and maintainability.
                </p>
              </div>

              {/* Verified Links Box */}
              <div className="p-6 bg-forest dark:bg-earthDark-surface text-ivory dark:text-earthDark-text rounded-sm border border-forest-light dark:border-earthDark-border space-y-4 shadow-plate-sm dark:shadow-plate-sm-dark">
                <span className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard block font-semibold">
                  PROJECT SPECIFICATIONS
                </span>
                <h3 className="font-serif text-xl font-bold">
                  Review Live or Codebase
                </h3>

                <div className="space-y-3 font-mono text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-terracotta hover:bg-terracotta-dark border border-terracotta-dark rounded-sm flex items-center justify-between transition-colors text-ivory"
                    >
                      <span>Open Live Application</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-forest-dark dark:bg-earthDark-card hover:bg-forest-light dark:hover:bg-earthDark-card/80 border border-ivory/20 dark:border-earthDark-border rounded-sm flex items-center justify-between transition-colors text-ivory"
                    >
                      <span>GitHub Repository</span>
                      <Github className="w-4 h-4 text-mustard dark:text-earthDark-mustard" />
                    </a>
                  )}
                </div>
              </div>

              {/* Inquire Box */}
              <div className="p-6 bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border rounded-sm space-y-3 text-center">
                <h4 className="font-serif text-lg font-bold text-charcoal dark:text-earthDark-text">
                  Questions about this build?
                </h4>
                <p className="text-xs text-charcoal/70 dark:text-earthDark-muted font-sans">
                  Ganesh is available to walk through code decisions and architecture in an interview.
                </p>
                <Button
                  onClick={onOpenContact}
                  variant="forestOutline"
                  size="sm"
                  className="w-full justify-center font-mono text-xs"
                >
                  Contact Ganesh
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Screenshots Gallery Section (When Available) */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="py-16 sm:py-24 bg-sand/30 dark:bg-earthDark-bg/60 border-y border-charcoal/15 dark:border-earthDark-border mb-20 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block mb-2">
                  // VISUAL INTERFACE ARCHIVE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal dark:text-earthDark-text">
                  Screenshots & Workflows
                </h2>
                <p className="text-sm text-charcoal-muted dark:text-earthDark-muted mt-1 font-sans">
                  Actual interfaces and operational views captured from the deployed system.
                </p>
              </div>

              <span className="font-mono text-xs text-charcoal/60 dark:text-earthDark-muted">
                {project.screenshots.length} CAPTURED SPECIMENS
              </span>
            </div>

            {/* Screenshots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.screenshots.map((screen, sIdx) => (
                <div
                  key={sIdx}
                  onClick={() => setSelectedScreenshot(screen)}
                  className="group bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border rounded-sm overflow-hidden shadow-sm hover:shadow-editorial dark:hover:shadow-editorial-dark hover:border-forest/50 dark:hover:border-earthDark-accent/50 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-sand/40 dark:bg-earthDark-surface relative">
                    <img
                      src={screen.url}
                      alt={screen.caption}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-forest/20 dark:bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-ivory dark:bg-earthDark-surface text-forest dark:text-earthDark-accent text-xs font-mono px-3 py-1 rounded-sm shadow-md flex items-center gap-1.5 font-semibold">
                        <Maximize2 className="w-3.5 h-3.5" /> Enlarge Specimen
                      </span>
                    </div>
                  </div>

                  <div className="p-4 border-t border-charcoal/10 dark:border-earthDark-border space-y-1">
                    <span className="font-mono text-[10px] text-terracotta uppercase tracking-wider block font-semibold">
                      FIGURE 0{sIdx + 1}
                    </span>
                    <h4 className="font-serif text-base font-bold text-charcoal dark:text-earthDark-text group-hover:text-forest dark:group-hover:text-earthDark-accent transition-colors">
                      {screen.caption}
                    </h4>
                    <p className="text-xs text-charcoal/70 dark:text-earthDark-muted line-clamp-2 font-sans">
                      {screen.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox / Screenshot Modal */}
      {selectedScreenshot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/85 dark:bg-black/85 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setSelectedScreenshot(null)}
        >
          <div
            className="bg-ivory dark:bg-earthDark-surface max-w-5xl w-full rounded-sm overflow-hidden border-2 border-forest dark:border-earthDark-accent shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-forest dark:bg-earthDark-card text-ivory px-5 py-3 flex items-center justify-between border-b border-forest-light dark:border-earthDark-border">
              <span className="font-mono text-xs uppercase tracking-widest text-mustard dark:text-earthDark-mustard font-semibold">
                {selectedScreenshot.caption}
              </span>
              <button
                onClick={() => setSelectedScreenshot(null)}
                className="text-ivory/80 hover:text-ivory p-1 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-ivory dark:bg-earthDark-card p-2 flex items-center justify-center">
              <img
                src={selectedScreenshot.url}
                alt={selectedScreenshot.caption}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
            </div>

            <div className="p-4 bg-sand/60 dark:bg-earthDark-surface border-t border-charcoal/15 dark:border-earthDark-border font-sans text-xs text-charcoal/80 dark:text-earthDark-muted flex items-center justify-between">
              <span>{selectedScreenshot.description}</span>
              <span className="font-mono text-charcoal/50 dark:text-earthDark-muted/60 text-[10px]">CLICK OUTSIDE TO DISMISS</span>
            </div>
          </div>
        </div>
      )}

      {/* Related Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="pb-6 mb-10 border-b border-charcoal/15 dark:border-earthDark-border flex items-center justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-forest dark:text-earthDark-accent font-bold block mb-1">
              // ARCHIVAL CROSS-REFERENCES
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
              Explore Related Projects
            </h2>
          </div>

          <Button
            to="/projects"
            variant="forestOutline"
            size="sm"
            icon={ArrowRight}
            className="font-mono text-xs hidden sm:inline-flex"
          >
            View All ({projects.length})
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedProjects.map((relProj, rIdx) => (
            <ProjectCard
              key={relProj.id}
              project={relProj}
              index={rIdx}
              layout="grid"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
