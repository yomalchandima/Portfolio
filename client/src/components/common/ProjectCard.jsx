import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project, onSelectProject }) {
  const { title, description, technologies, image, githubUrl, liveUrl } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-150 hover:border-border-strong">
      {/* Screenshot / Preview */}
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted text-left focus:outline-none"
        aria-label={`View details for ${title}`}
      >
        <img
          src={image}
          alt={`${title} interface preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-base sm:text-[17px] font-bold text-primary leading-snug">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left hover:text-accent transition-colors"
            >
              {title}
            </button>
          </h3>

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Open ${title} project details`}
            className="mt-0.5 shrink-0 rounded p-0.5 text-secondary transition-colors hover:text-primary"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <p className="mt-2 flex-1 text-xs sm:text-[13px] leading-relaxed text-secondary">
          {description}
        </p>

        {/* Tech Tags */}
        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`Technologies used in ${title}`}
        >
          {technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-primary/90"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Action Links */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-medium">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="text-primary hover:text-accent transition-colors"
          >
            Project Details
          </button>

          <div className="flex items-center gap-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary hover:text-primary transition-colors"
                aria-label={`${title} source code on GitHub`}
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary hover:text-primary transition-colors"
                aria-label={`${title} live demo`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span
                className="text-secondary/60 cursor-default"
                title="Live demo link will be added upon public deployment"
              >
                Demo N/A
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
