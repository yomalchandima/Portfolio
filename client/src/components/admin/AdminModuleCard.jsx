export default function AdminModuleCard({
  icon: Icon,
  title,
  description,
  plannedFeatures = [],
  statusLabel = 'Planned — Phase 2',
}) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-primary">
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </div>
        <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-secondary">
          {statusLabel}
        </span>
      </div>

      <h3 className="mt-4 font-heading text-lg font-bold text-primary">
        {title}
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-secondary">
        {description}
      </p>

      {plannedFeatures.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-secondary">
          {plannedFeatures.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
