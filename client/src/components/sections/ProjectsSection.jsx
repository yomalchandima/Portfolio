import { useState } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import SectionHeader from '../common/SectionHeader';
import ProjectCard from '../common/ProjectCard';
import ProjectDetailModal from '../common/ProjectDetailModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const { projectsSection, isLoading, hasLoadedFromApi } = usePortfolio();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-divider py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Section Header Column */}
          <div className="xl:col-span-3">
            <SectionHeader
              number={projectsSection.number}
              eyebrow={projectsSection.eyebrow}
              heading={projectsSection.heading}
              description={projectsSection.description}
            />
          </div>

          {/* Project Showcase Cards */}
          <div className="xl:col-span-9">
            {isLoading && !hasLoadedFromApi && projectsSection.items.length === 0 ? (
              <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
                Loading projects...
              </div>
            ) : projectsSection.items.length === 0 ? (
              <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
                No projects are currently published. Check back soon.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
                {projectsSection.items.map((project) => (
                  <ProjectCard
                    key={project.id || project.slug}
                    project={project}
                    onSelectProject={setSelectedProject}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
