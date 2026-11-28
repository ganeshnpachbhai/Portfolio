import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useDocumentTitle(title, description) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | GANESH.DEV — Project Showcase Studio`
      : 'GANESH.DEV — Project Showcase Studio | Python Full Stack Developer';
    document.title = fullTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description, location.pathname]);
}
