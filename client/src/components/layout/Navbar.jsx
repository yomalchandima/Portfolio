import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navigationLinks } from '../../data/portfolioData';
import { usePortfolio } from '../../hooks/usePortfolio';
import { scrollToSection } from '../../utils/scrollToSection';
import ThemeToggle from '../common/ThemeToggle';
import Button from '../common/Button';

export default function Navbar({ activeSection, onSelectSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile } = usePortfolio();

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const scrolled = scrollToSection(sectionId);
    if (scrolled && onSelectSection) {
      onSelectSection(sectionId);
    }
    setMobileMenuOpen(false);
  };

  const isLocalPdf = profile.resumeUrl?.startsWith('/');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background transition-colors duration-180">
      <div className="container-page flex h-16 sm:h-[72px] items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          className="font-heading text-2xl font-bold tracking-tight text-primary"
          aria-label={`${profile.name} — Home`}
        >
          {profile.logoText}
          <span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-primary'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full transition-opacity duration-150 ${
                        isActive ? 'bg-accent opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3.5">
          <ThemeToggle />
          <Button
            as="a"
            href={profile.resumeUrl}
            download={isLocalPdf ? 'Yomal_Peiris_Resume.pdf' : undefined}
            target={isLocalPdf ? undefined : '_blank'}
            rel={isLocalPdf ? undefined : 'noopener noreferrer'}
            variant="primary"
            size="sm"
            className="px-4 py-2 text-xs sm:text-sm"
          >
            <span>Resume</span>
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-primary transition-colors hover:bg-surface-muted"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="container-page py-4">
            <ul className="flex flex-col divide-y divide-border/70">
              {navigationLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavClick(event, link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                        isActive ? 'text-primary' : 'text-secondary hover:text-primary'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-2">
              <Button
                as="a"
                href={profile.resumeUrl}
                download={isLocalPdf ? 'Yomal_Peiris_Resume.pdf' : undefined}
                target={isLocalPdf ? undefined : '_blank'}
                rel={isLocalPdf ? undefined : 'noopener noreferrer'}
                variant="primary"
                size="md"
                className="w-full"
              >
                <span>Download Resume</span>
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
