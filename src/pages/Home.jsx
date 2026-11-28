import React from 'react';
import Hero from '../sections/Hero';
import FeaturedProjects from '../sections/FeaturedProjects';
import Skills from '../sections/Skills';
import AboutPreview from '../sections/AboutPreview';
import ExperiencePreview from '../sections/ExperiencePreview';
import ContactSection from '../sections/ContactSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home({ onOpenContact }) {
  useDocumentTitle(
    'Home Studio',
    'Portfolio & Project Showcase Studio of Ganesh Pachbhai, Python Full Stack Developer specializing in Django, SQL, and responsive web platforms.'
  );

  return (
    <main>
      <Hero onOpenContact={onOpenContact} />
      <FeaturedProjects limit={3} showFilter={true} showViewAll={true} />
      <Skills />
      <AboutPreview />
      <ExperiencePreview />
      <ContactSection onOpenContact={onOpenContact} />
    </main>
  );
}
