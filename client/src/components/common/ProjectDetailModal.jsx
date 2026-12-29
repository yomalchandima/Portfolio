import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import Button from './Button';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface text-primary"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full border-b border-border bg-surface-muted">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-3 top-3 rounded-lg border border-border bg-surface p-1.5 text-primary hover:bg-surface-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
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

          <p className="mt-3 text-sm leading-relaxed text-secondary">
            {project.details || project.description}
          </p>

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

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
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
    </div>
  );
}
