import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ContactModal from './components/ContactModal';

// Lazy load route pages for performance & minimal bundle overhead
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const About = lazy(() => import('./pages/About'));
const Experience = lazy(() => import('./pages/Experience'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Editorial Loading Specimen Fallback
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-ivory dark:bg-earthDark-bg">
      <div className="w-10 h-10 border-2 border-forest dark:border-earthDark-accent border-t-transparent dark:border-t-transparent rounded-full animate-spin mb-4" />
      <span className="font-mono text-xs text-charcoal/60 dark:text-earthDark-muted uppercase tracking-widest">
        LOADING STUDIO PUBLICATION...
      </span>
    </div>
  );
}

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-ivory dark:bg-earthDark-bg text-charcoal dark:text-earthDark-text selection:bg-terracotta selection:text-ivory transition-colors duration-300">
          {/* Sticky Editorial Navbar with Theme Switcher */}
          <Navbar onOpenContact={handleOpenContact} />

          {/* Dynamic Route Content */}
          <div className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home onOpenContact={handleOpenContact} />} />
                <Route path="/projects" element={<Projects onOpenContact={handleOpenContact} />} />
                <Route path="/projects/:slug" element={<ProjectDetails onOpenContact={handleOpenContact} />} />
                <Route path="/about" element={<About onOpenContact={handleOpenContact} />} />
                <Route path="/experience" element={<Experience onOpenContact={handleOpenContact} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>

          {/* Global Editorial Footer */}
          <Footer onOpenContact={handleOpenContact} />

          {/* Global Direct Dispatch Contact Terminal Modal */}
          <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
        </div>
      </Router>
    </ThemeProvider>
  );
}
