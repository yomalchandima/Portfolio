import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import ProjectCard from '../common/ProjectCard';
import ProjectDetailModal from '../common/ProjectDetailModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-divider py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Section Header Column */}
          <div className="xl:col-span-3 flex flex-col items-start justify-between">
            <div>
              <SectionHeader
                number={projectsData.number}
                eyebrow={projectsData.eyebrow}
                heading={projectsData.heading}
                description={projectsData.description}
              />

              <div className="mt-6">
                <Button
                  as="a"
                  href={projectsData.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                >
                  <span>View All Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Project Showcase Cards */}
          <div className="xl:col-span-9">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
              {projectsData.items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelectProject={setSelectedProject}
                />
              ))}
            </div>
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
