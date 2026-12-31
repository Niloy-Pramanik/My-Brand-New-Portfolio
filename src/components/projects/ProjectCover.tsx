import Image from 'next/image';
import { SCENES } from '@/components/projects/backdropScenes';
import type { Project } from '@/lib/data';

interface ProjectCoverProps {
  project: Project;
  sizes: string;
  eager?: boolean;
  /** `card` tucks the screenshot into the lower right; `stage` centres it whole. */
  layout?: 'card' | 'stage';
}

/** Project screenshot in a window, set on a scene that shows what kind of project it is. */
export function ProjectCover({ project, sizes, eager = false, layout = 'card' }: ProjectCoverProps) {
  const Scene = SCENES[project.backdrop];
  const card = layout === 'card';

  return (
    <div className={`absolute inset-0 overflow-hidden ${card ? '' : 'flex items-center justify-center'}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <Scene />
      </svg>
      {project.image && (
        <div
          className={`overflow-hidden bg-[#1a1a2e] shadow-[0_18px_50px_rgba(0,0,0,0.45)] ${
            card
              ? 'absolute left-[22%] top-[27%] right-[6%] -bottom-2 rounded-t-xl transition-transform duration-500 ease-out group-hover:-translate-y-2 [@media(hover:none)]:group-data-live:-translate-y-2'
              : 'relative w-[80%] md:w-[72%] rounded-lg md:rounded-2xl'
          }`}
        >
          <div aria-hidden="true" className="flex items-center gap-1.5 h-4 md:h-6 px-2.5 md:px-3">
            {['bg-sawad-accent', 'bg-[#ffc53d]', 'bg-sawad-lime'].map((dot) => <span key={dot} className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${dot}`} />)}
          </div>
          <div className={`relative ${card ? 'h-full' : 'aspect-[16/10]'}`}>
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              loading={eager ? 'eager' : 'lazy'}
              sizes={sizes}
              className="object-cover object-left-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
