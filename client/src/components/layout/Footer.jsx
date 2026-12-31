import {
  ArrowUp,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { navigationLinks } from '../../data/portfolioData';
import { usePortfolio } from '../../hooks/usePortfolio';
import { scrollToSection } from '../../utils/scrollToSection';

const ICON_MAP = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  link: ExternalLink,
};

function resolveChannelIcon(channel) {
  if (channel.icon && channel.icon !== 'link' && ICON_MAP[channel.icon]) {
    return ICON_MAP[channel.icon];
  }
  const href = (channel.href || '').toLowerCase();
  const label = (channel.label || '').toLowerCase();
  if (href.includes('instagram.com') || label.includes('insta')) {
    return Instagram;
  }
  if (href.includes('github.com') || label.includes('github')) {
    return Github;
  }
  if (href.includes('linkedin.com') || label.includes('linkedin')) {
    return Linkedin;
  }
  if (href.startsWith('mailto:') || label.includes('email')) {
    return Mail;
  }
  return ICON_MAP[channel.icon] || ExternalLink;
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { profile, contact } = usePortfolio();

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
                {profile.logoText}
                <span className="text-accent">.</span>
              </a>
              <span className="text-border-strong" aria-hidden="true">
                |
              </span>
              <span className="text-xs text-secondary">
                {profile.title?.replace(/\.$/, '')}
              </span>
            </div>
            <p className="text-xs text-secondary">
              &copy; {currentYear} {profile.name}. All rights reserved.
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
            {contact.channels.map((channel) => {
              const IconComponent = resolveChannelIcon(channel);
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
