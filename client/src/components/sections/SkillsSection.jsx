import { Code2, Database, Monitor, Server, Wrench } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import SectionHeader from '../common/SectionHeader';
import TechIcon from '../common/TechIcon';

const CATEGORY_ICONS = {
  code: Code2,
  monitor: Monitor,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export default function SkillsSection() {
  const { skillsSection } = usePortfolio();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-divider py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Left Header */}
          <div className="xl:col-span-3">
            <SectionHeader
              number={skillsSection.number}
              eyebrow={skillsSection.eyebrow}
              heading={skillsSection.heading}
              description={skillsSection.description}
            />
          </div>

          {/* Right Category Cards */}
          <div className="xl:col-span-9">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
              {skillsSection.categories.map((category) => {
                const IconComponent = CATEGORY_ICONS[category.icon] || Code2;
                return (
                  <div
                    key={category.id}
                    className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors duration-150 hover:border-border-strong"
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent
                        className="h-4 w-4 shrink-0 text-primary"
                        strokeWidth={2}
                      />
                      <h3 className="font-heading text-sm font-bold text-primary">
                        {category.title}
                      </h3>
                    </div>

                    {category.skills.length === 0 ? (
                      <p className="mt-5 text-xs text-secondary">
                        No skills listed yet.
                      </p>
                    ) : (
                      <ul
                        className="mt-5 flex flex-wrap items-center gap-3"
                        aria-label={`${category.title} technologies`}
                      >
                        {category.skills.map((skill) => (
                          <li
                            key={skill.id || skill.name}
                            title={
                              skill.proficiency
                                ? `${skill.name} (${skill.proficiency})`
                                : skill.name
                            }
                            className="group flex flex-col items-center gap-1.5"
                          >
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/70 bg-background p-1.5 transition-colors group-hover:border-border-strong">
                              <TechIcon
                                id={skill.iconId || skill.id}
                                className="h-6 w-6"
                              />
                            </div>
                            <span className="text-[11px] font-medium text-secondary group-hover:text-primary transition-colors">
                              {skill.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
