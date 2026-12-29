import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { contactData, navigationLinks, profileData } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scrollToSection';

const ICON_MAP = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleAnchorClick = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page py-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand & Copyright */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3">
              <a
                href="#home"
                onClick={(event) => handleAnchorClick(event, 'home')}
                className="font-heading text-xl font-bold tracking-tight text-primary"
              >
                {profileData.logoText}
                <span className="text-accent">.</span>
              </a>
              <span className="text-border-strong" aria-hidden="true">
                |
              </span>
              <span className="text-xs text-secondary">
                Software Developer &amp; CS Undergraduate
              </span>
            </div>
            <p className="text-xs text-secondary">
              &copy; {currentYear} {profileData.name}. All rights reserved.
            </p>
          </div>

          {/* Quick Section Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-5 text-xs font-medium text-secondary">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(event) => handleAnchorClick(event, link.id)}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            {contactData.channels.map((channel) => {
              const IconComponent = ICON_MAP[channel.icon] || Mail;
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={channel.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition-colors hover:border-border-strong hover:text-primary"
                >
                  <IconComponent className="h-3.5 w-3.5" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={(event) => handleAnchorClick(event, 'home')}
              aria-label="Scroll back to top"
              title="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition-colors hover:border-border-strong hover:text-primary"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
