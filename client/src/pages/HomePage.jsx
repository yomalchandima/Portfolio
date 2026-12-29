import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { navigationLinks } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scrollToSection';
import PublicLayout from '../components/layout/PublicLayout';
import HomeSection from '../components/sections/HomeSection';
import AboutSection from '../components/sections/AboutSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import SkillsSection from '../components/sections/SkillsSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  const location = useLocation();
  const sectionIds = useMemo(() => navigationLinks.map((item) => item.id), []);
  const [activeSection, setActiveSection] = useActiveSection(sectionIds, 'home');

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      // Allow initial layout paint before scrolling to hash target
      const timer = window.setTimeout(() => {
        scrollToSection(targetId);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <PublicLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
    >
      <HomeSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </PublicLayout>
  );
}
