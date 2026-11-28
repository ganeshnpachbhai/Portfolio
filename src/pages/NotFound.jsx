import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Compass, Layers } from 'lucide-react';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle(
    'Page Not Found | 404',
    'The requested editorial page or project route could not be found in the GANESH.DEV studio portfolio archives.'
  );

  return (
    <main className="min-h-[75vh] flex items-center justify-center py-20 bg-ivory dark:bg-earthDark-bg transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
        <EditorialBadge variant="terracotta" size="md">
          INDEX ERROR 404 // ROUTE DISCONNECTED
        </EditorialBadge>

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-charcoal dark:text-earthDark-text tracking-tight">
          Page Not Found in Studio Archives
        </h1>

        <p className="text-base sm:text-lg text-charcoal-muted dark:text-earthDark-muted font-sans max-w-lg mx-auto leading-relaxed">
          The publication or portfolio route you requested could not be located in GANESH.DEV. It may have moved or been retired.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Button
            to="/"
            variant="primary"
            size="md"
            icon={Home}
            iconPosition="left"
            className="font-mono text-xs"
          >
            Return to Studio Home
          </Button>

          <Button
            to="/projects"
            variant="secondary"
            size="md"
            icon={Layers}
            className="font-mono text-xs"
          >
            Browse Work Catalogue
          </Button>
        </div>
      </div>
    </main>
  );
}
