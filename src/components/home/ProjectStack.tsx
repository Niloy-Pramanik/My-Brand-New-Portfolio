import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { CardStack } from '@/components/shared/CardStack';
import { PROJECTS, type Project } from '@/lib/data';
import { COVER_COLORS } from '@/lib/palette';

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-[2rem] p-3 md:p-4 flex flex-col @4xl:grid @4xl:grid-cols-12 shadow-[0_-10px_40px_rgba(0,0,0,0.28)]"
      style={{ backgroundColor: COVER_COLORS[project.backdrop].base, color: COVER_COLORS[project.backdrop].ink }}
    >
      <div className="relative aspect-[16/10] @lg:aspect-[2/1] @2xl:aspect-[5/2] @4xl:aspect-[16/10] @4xl:self-center rounded-3xl overflow-hidden @4xl:col-span-7">
        <ProjectCover project={project} sizes="(min-width: 1024px) 540px, 92vw" />
      </div>
      <div className="flex flex-col px-3 pt-5 pb-3 @4xl:col-span-5 @4xl:pl-8 @4xl:pr-5 @4xl:py-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-none tracking-tight @4xl:text-balance">{project.title}</h3>
          <span aria-hidden="true" className="w-11 h-11 -mt-1 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={20} />
          </span>
        </div>
        <p className="font-semibold leading-snug mt-2">{project.subtitle}</p>
        <p className="leading-relaxed mt-3 @4xl:mt-5">{project.description}</p>
        <p className="mt-auto pt-4 text-sm">{project.tech.slice(0, 4).join(', ')}</p>
      </div>
    </Link>
  );
}

export function ProjectStack({ limit }: { limit: number }) {
  return (
    <CardStack>
      {PROJECTS.slice(0, limit).map((project) => <ProjectCard key={project.slug} project={project} />)}
    </CardStack>
  );
}
