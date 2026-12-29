import {
  ArrowUpRight,
  GraduationCap,
  Laptop,
  Layers,
  MapPin,
} from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scrollToSection';
import Button from '../common/Button';
import CodeProfileCard from '../common/CodeProfileCard';

const FACT_ICONS = {
  'map-pin': MapPin,
  'graduation-cap': GraduationCap,
  laptop: Laptop,
  layers: Layers,
};

export default function HomeSection() {
  const handleJump = (event, targetId) => {
    event.preventDefault();
    scrollToSection(targetId);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Column 1: Hero Introduction */}
          <div className="lg:col-span-6 xl:col-span-4">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {profileData.availability}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-4xl sm:text-5xl xl:text-[50px] font-bold tracking-tight text-primary leading-[1.08]"
            >
              {profileData.greeting}
              <br />
              {profileData.name}
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-3 font-heading text-lg sm:text-xl font-medium text-secondary">
              {profileData.title}
            </p>

            <p className="mt-4 max-w-md text-sm sm:text-[15px] leading-relaxed text-secondary">
              {profileData.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button
                as="a"
                href="#projects"
                onClick={(event) => handleJump(event, 'projects')}
                variant="primary"
                size="md"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Button>

              <Button
                as="a"
                href="#contact"
                onClick={(event) => handleJump(event, 'contact')}
                variant="secondary"
                size="md"
              >
                <span>Contact Me</span>
              </Button>
            </div>
          </div>

          {/* Column 2: Code-Editor Profile Panel */}
          <div className="lg:col-span-6 xl:col-span-5">
            <CodeProfileCard codeProfile={profileData.codeProfile} />
          </div>

          {/* Column 3: Quick Metadata Facts
              - Stacked vertical column on xl (>=1280px) matching the 3-column overview reference
              - Clean 2-col / 4-col bar below hero on tablet & standard laptop (<1280px) */}
          <div className="lg:col-span-12 xl:col-span-3">
            <dl className="grid grid-cols-1 divide-y divide-border border-t border-border pt-2 sm:grid-cols-2 sm:divide-y-0 sm:gap-6 sm:pt-6 lg:grid-cols-4 xl:grid-cols-1 xl:gap-0 xl:divide-y xl:border-t-0 xl:pt-0">
              {profileData.quickFacts.map((fact, idx) => {
                const IconComponent = FACT_ICONS[fact.icon] || Layers;
                return (
                  <div
                    key={fact.id}
                    className={`flex items-center gap-3.5 py-3.5 sm:py-1 xl:py-3.5 ${
                      idx > 0 ? 'lg:border-l lg:border-border lg:pl-6 xl:border-l-0 xl:pl-0' : ''
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-primary">
                      <IconComponent className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 truncate text-sm font-bold text-primary">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
