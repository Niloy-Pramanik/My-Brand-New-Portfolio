import { pageMetadata } from '@/lib/metadata';
import { ProjectIndex } from '@/components/projects/ProjectIndex';
import { ProjectShowcase } from '@/components/projects/ProjectShowcase';
import { PageHero } from '@/components/shared/PageHero';

const DESCRIPTION = 'Seven projects spanning software engineering, applied AI, browser integration and reinforcement learning research.';

export const metadata = pageMetadata('Projects — Niloy Pramanik', DESCRIPTION, '/projects');

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <PageHero line1="ALL" line2="PROJECTS" description={DESCRIPTION} aside={<ProjectIndex />} />
      <ProjectShowcase />
    </div>
  );
}
