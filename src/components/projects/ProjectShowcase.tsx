import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { TECH_ICONS } from '@/components/shared/techIcons';
import { WindowCard } from '@/components/shared/WindowCard';
import { PROJECTS, type Project } from '@/lib/data';
import { COVER_COLORS } from '@/lib/palette';

function ProjectWindow({ project, featured }: { project: Project; featured: boolean }) {
  const { base, ink } = COVER_COLORS[project.backdrop];

  return (
    <WindowCard color={base} pale={project.backdrop === 'studio'} className={`relative flex flex-col ${featured ? 'xl:grid xl:grid-cols-12' : ''}`}>
      <div className={`relative aspect-[16/10] overflow-hidden ${featured ? 'xl:col-span-7 xl:aspect-auto xl:min-h-[27rem]' : ''}`}>
        <ProjectCover
          project={project}
          eager={featured}
          sizes={featured ? '(min-width: 1280px) 560px, 75vw' : '(min-width: 768px) 38vw, 75vw'}
        />
      </div>
      <div style={{ color: ink }} className={`flex flex-col flex-1 px-5 pt-6 pb-10 md:px-7 md:pt-7 md:pb-12 ${featured ? 'xl:col-span-5 xl:px-9 xl:pt-9 xl:pb-14' : ''}`}>
        <h2 className={`font-display font-extrabold leading-[0.95] tracking-[-0.03em] ${featured ? 'text-4xl md:text-[3.25rem]' : 'text-3xl md:text-4xl'}`}>{project.title}</h2>
        <p className="font-semibold leading-snug mt-3">{project.subtitle}</p>
        <p className={`leading-relaxed mt-3 ${featured ? 'md:text-lg' : ''}`}>{featured ? project.overview : project.description}</p>
        <div className="mt-auto pt-7 flex items-end justify-between gap-4">
          <ul className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((tech) => (
              TECH_ICONS[tech]
                ? <li key={tech} title={tech} className="w-9 h-9 rounded-[10px] bg-white text-[#0f0f1c] grid place-items-center [&>svg]:w-5 [&>svg]:h-5">{TECH_ICONS[tech]}<span className="sr-only">{tech}</span></li>
                : <li key={tech} className="h-9 px-3 rounded-[10px] bg-white text-[#0f0f1c] text-[13px] font-medium flex items-center">{tech}</li>
            ))}
          </ul>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`${project.title} project details`}
            className="w-12 h-12 rounded-full bg-[#0f0f1c] text-white grid place-items-center shrink-0 after:absolute after:inset-0"
          >
            <ArrowUpRight size={22} aria-hidden="true" className="live-turn" />
          </Link>
        </div>
      </div>
    </WindowCard>
  );
}

export function ProjectShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-8 lg:gap-x-6 lg:gap-y-10">
      {PROJECTS.map((project, index) => (
        // After the wide first window, pairs close in from either side.
        <ScrollShift
          key={project.slug}
          y={60}
          {...(index === 0 ? { scale: 0.88 } : { x: index % 2 ? -70 : 70, rotate: index % 2 ? -4 : 4 })}
          className={index === 0 ? 'md:col-span-2' : ''}
        >
          <ProjectWindow project={project} featured={index === 0} />
        </ScrollShift>
      ))}
    </div>
  );
}
