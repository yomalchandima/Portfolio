export default function SectionHeader({
  number,
  eyebrow,
  heading,
  description,
  className = '',
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase">
          {number && <span className="text-accent">{number}</span>}
          <span className="inline-block h-px w-5 bg-border-strong" aria-hidden="true" />
          <span className="text-secondary">{eyebrow}</span>
        </div>
      )}

      <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-primary leading-[1.15]">
        {heading}
        <span className="text-accent">.</span>
      </h2>

      {description && (
        <p className="mt-4 text-justify text-sm sm:text-[15px] leading-relaxed text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
