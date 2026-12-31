import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function AdminModuleCard({
  icon: Icon,
  title,
  description,
  metricLabel,
  to,
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-border-strong"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-primary">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </div>
          {metricLabel && (
            <span className="rounded-full bg-accent-subtle px-2.5 py-0.5 text-[11px] font-semibold text-accent-strong">
              {metricLabel}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-bold text-primary group-hover:text-accent transition-colors">
            {title}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-secondary group-hover:text-primary transition-colors" />
        </div>

        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-secondary">
          {description}
        </p>
      </div>
    </Link>
  );
}
