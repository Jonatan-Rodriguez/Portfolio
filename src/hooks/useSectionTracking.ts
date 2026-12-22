import { useEffect, useRef } from 'react';
import { trackEvent } from '../utils/analytics';

export type SectionName =
  | 'home'
  | 'about'
  | 'education'
  | 'projects'
  | 'experience'
  | 'contact';

const viewedSections = new Set<SectionName>();

export const useSectionTracking = (sectionName: SectionName) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef || viewedSections.has(sectionName)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !viewedSections.has(sectionName)) {
          viewedSections.add(sectionName);
          trackEvent('section_view', { section_name: sectionName });
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: '-15% 0px -15% 0px',
      }
    );

    observer.observe(currentRef);

    return () => {
      observer.disconnect();
    };
  }, [sectionName]);

  return ref;
};
