import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import Button from './Button';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[calc(100vh-2rem)] sm:max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-surface text-primary"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Pinned Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-20 rounded-lg border border-border bg-surface/95 p-1.5 text-primary transition-colors hover:bg-surface-muted"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="relative aspect-[16/9] w-full border-b border-border bg-surface-muted">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-accent-subtle px-2.5 py-0.5 text-xs font-medium text-accent-strong">
                {project.category}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 font-heading text-2xl font-bold text-primary"
            >
              {project.title}
              <span className="text-accent">.</span>
            </h3>

            <p className="mt-3 whitespace-pre-line text-justify text-sm leading-relaxed text-secondary">
              {project.details || project.description}
            </p>

            {Array.isArray(project.technologies) &&
              project.technologies.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    Technologies
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* Pinned Bottom Action Bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-border bg-surface px-5 py-4 sm:px-6">
          {project.githubUrl && (
            <Button
              as="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="subtle"
              size="sm"
            >
              <Github className="h-4 w-4" />
              <span>View on GitHub</span>
            </Button>
          )}
          {project.liveUrl && (
            <Button
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
