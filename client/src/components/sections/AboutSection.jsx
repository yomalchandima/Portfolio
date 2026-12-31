import { Code2, GraduationCap, Layers } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import SectionHeader from '../common/SectionHeader';

const HIGHLIGHT_ICONS = {
  'graduation-cap': GraduationCap,
  code: Code2,
  layers: Layers,
};

export default function AboutSection() {
  const { about } = usePortfolio();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-divider py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Column 1: Biography */}
          <div className="lg:col-span-4">
            <SectionHeader
              number={about.number}
              eyebrow={about.eyebrow}
              heading={about.heading}
            />
            <p className="mt-5 whitespace-pre-line text-justify text-sm sm:text-[15px] leading-relaxed text-secondary">
              {about.biography}
            </p>
          </div>

          {/* Column 2: Education, Focus, Interests */}
          <div className="lg:col-span-4">
            <div className="divide-y divide-border border-y border-border lg:border-y-0">
              {about.highlights.map((item, idx) => {
                const IconComponent = HIGHLIGHT_ICONS[item.icon] || Layers;
                return (
                  <div
                    key={item.id || idx}
                    className={`flex items-start gap-4 py-4 ${
                      idx === 0 ? 'lg:pt-1' : ''
                    }`}
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                      <IconComponent className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-xs font-medium text-secondary">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm sm:text-[15px] font-bold text-primary leading-snug">
                        {item.primary}
                      </p>
                      {item.secondary && (
                        <p className="mt-0.5 text-xs sm:text-[13px] text-secondary">
                          {item.secondary}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 3: Experience & Learning Timeline */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                className="h-4 w-[3px] rounded-full bg-accent"
                aria-hidden="true"
              />
              <h3 className="font-heading text-base font-bold text-primary">
                {about.timelineHeading}
              </h3>
            </div>

            {about.timeline.length === 0 ? (
              <p className="mt-5 text-xs text-secondary">
                Experience entries will appear here once added.
              </p>
            ) : (
              <ol className="relative mt-6 ml-2 border-l border-border space-y-7">
                {about.timeline.map((entry, idx) => (
                  <li key={entry.id || idx} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5.5px] top-1.5 h-2.5 w-2.5 rounded-full ${
                        entry.isHighlighted
                          ? 'bg-accent ring-4 ring-background'
                          : 'border-2 border-border-strong bg-background ring-4 ring-background'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-heading text-sm sm:text-[15px] font-bold text-primary">
                        {entry.title}
                      </h4>

                      <div className="flex items-center gap-2 text-xs">
                        {entry.badge && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-medium ${
                              entry.isHighlighted
                                ? 'bg-accent-subtle text-accent-strong'
                                : 'border border-border bg-surface text-secondary'
                            }`}
                          >
                            {entry.badge}
                          </span>
                        )}
                        {entry.period && (
                          <span className="font-medium text-secondary">
                            {entry.period}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-1.5 whitespace-pre-line text-justify text-xs sm:text-[13px] leading-relaxed text-secondary">
                      {entry.description}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
