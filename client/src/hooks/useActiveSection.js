import { useEffect, useState } from 'react';

/**
 * Observes page sections and tracks which section ID is currently active in the viewport.
 */
export function useActiveSection(sectionIds = [], defaultId = 'home') {
  const [activeSection, setActiveSection] = useState(defaultId);

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return undefined;
    }

    const handleScrollBounds = () => {
      if (window.scrollY < 100) {
        setActiveSection(sectionIds[0]);
        return;
      }

      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (nearPageBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    window.addEventListener('scroll', handleScrollBounds, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, [sectionIds]);

  return [activeSection, setActiveSection];
}
