import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { COVER_COLORS } from '@/lib/palette';
import { PROJECTS, type Project } from '@/lib/data';
import { BuildTimeline } from '@/components/projects/detail/BuildTimeline';
import { ProblemSolution } from '@/components/projects/detail/ProblemSolution';
import { Contributions, EngineeringNotes, FeatureRows, TechKeys } from '@/components/projects/detail/ProjectPanels';
import { ProjectToc } from '@/components/projects/detail/ProjectToc';
import { RichText } from '@/components/projects/detail/RichText';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { HeadingLines } from '@/components/shared/HeadingLines';
import { PageHero } from '@/components/shared/PageHero';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { ScrollText } from '@/components/shared/ScrollText';
import { WindowCard } from '@/components/shared/WindowCard';

function buildToc(project: Project) {
  const items: { id: string; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem-solution', label: 'Problem & Solution' },
  ];
  if (project.features?.length) items.push({ id: 'features', label: 'Features' });
  if (project.implementation?.length) items.push({ id: 'implementation', label: 'Implementation' });
  if (project.contributions?.length) items.push({ id: 'contributions', label: 'Contributions' });
  if (project.considerations?.length) items.push({ id: 'considerations', label: 'Considerations' });
  items.push({ id: 'stack', label: 'Tech Stack' });
  return items;
}

function DetailSection({ id, line1, line2, children }: { id: string; line1: string; line2: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      <HeadingLines line1={line1} line2={line2} className="mb-7 md:mb-10 text-[clamp(1.75rem,3.4vw,2.75rem)]" />
      {children}
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const next = PROJECTS[(PROJECTS.findIndex((item) => item.slug === project.slug) + 1) % PROJECTS.length];
  const { base, ink, accent } = COVER_COLORS[project.backdrop];
  const nextColors = COVER_COLORS[next.backdrop];
  const pale = project.backdrop === 'studio';

  return (
    <article className={`page-shell ${pale ? 'tone-pale' : ''}`} style={{ '--tone': base, '--tone-ink': ink, '--accent': accent } as CSSProperties}>
      <Link href="/projects" className="inline-flex items-center gap-2 min-h-11 text-sm text-sawad-muted-strong hover:text-sawad-accent transition-colors">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      <PageHero line1={project.title} line2="PROJECT DETAILS" description={project.subtitle}>
        <p className="text-sm text-(--accent) mt-4">{project.category}</p>
        <div className="flex flex-wrap max-md:justify-center gap-3 mt-8">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sawad-accent font-medium hover:bg-sawad-accent-hover transition-colors">
            GitHub Repository <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/8 font-medium hover:bg-white hover:text-[#1a1a2e] transition-colors">
              Live Website <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </PageHero>

      {project.image && (
        <figure className="mb-12 md:mb-20">
          <ScrollShift y={70} scale={0.86}>
            <div className="group relative aspect-[4/3] md:aspect-video rounded-3xl overflow-hidden">
              <ProjectCover project={project} layout="stage" eager sizes="(min-width: 1440px) 980px, 80vw" />
            </div>
          </ScrollShift>
          {project.imageCaption && <figcaption className="text-xs text-sawad-muted mt-3">{project.imageCaption}</figcaption>}
        </figure>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)] gap-x-12 gap-y-10">
        <ProjectToc items={buildToc(project)} />
        <div className="min-w-0 grid grid-cols-1 gap-20 md:gap-32 [&_section]:min-w-0 [&_section]:scroll-mt-28">
          <DetailSection id="overview" line1="PROJECT" line2="OVERVIEW">
            <ScrollShift y={50} rotate={-2}>
              <WindowCard color="#ffffff" pale className="px-6 pt-8 pb-14 md:px-12 md:pt-14 md:pb-24">
                <ScrollText paragraphs={[project.overview]} className="font-display font-extrabold text-[1.625rem] md:text-[2.75rem] leading-[1.12] tracking-[-0.035em] text-pretty" />
              </WindowCard>
            </ScrollShift>
          </DetailSection>

          <DetailSection id="problem-solution" line1="PROBLEM" line2="& SOLUTION">
            <ProblemSolution problem={project.problem} solution={project.solution} />
          </DetailSection>

          {project.features?.length > 0 && (
            <DetailSection id="features" line1="KEY" line2="FEATURES">
              <FeatureRows features={project.features} />
            </DetailSection>
          )}

          {project.implementation?.length > 0 && (
            <DetailSection id="implementation" line1="TECHNICAL" line2="IMPLEMENTATION">
              <BuildTimeline>{project.implementation.map((step) => <RichText key={step}>{step}</RichText>)}</BuildTimeline>
            </DetailSection>
          )}

          {project.contributions && project.contributions.length > 0 && (
            <DetailSection id="contributions" line1="MY" line2="CONTRIBUTIONS">
              <ScrollShift y={50} rotate={2}>
                <Contributions items={project.contributions} color={base} ink={ink} pale={pale} />
              </ScrollShift>
            </DetailSection>
          )}

          {project.considerations && project.considerations.length > 0 && (
            <DetailSection id="considerations" line1="CONSIDERATIONS" line2="& LIMITATIONS">
              <EngineeringNotes notes={project.considerations} />
            </DetailSection>
          )}

          <DetailSection id="stack" line1="TECHNOLOGY" line2="STACK">
            <TechKeys tech={project.tech} />
            {project.slug === 'merit-rp' && (
              <Link href="/research" className="group inline-flex items-center gap-1.5 mt-10 text-sawad-accent hover:text-white transition-colors">
                Research contribution and submission status
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </DetailSection>
        </div>
      </div>

      <ScrollShift y={60} scale={0.88} className="mt-20 md:mt-32">
        <Link
          href={`/projects/${next.slug}`}
          className="group rounded-[2rem] overflow-hidden grid md:grid-cols-2"
          style={{ backgroundColor: nextColors.base, color: nextColors.ink }}
        >
          <span className="p-6 md:p-10 flex flex-col justify-between gap-10">
            <span className="font-medium">Next project</span>
            <span className="flex items-end justify-between gap-6">
              <span className="font-display font-black text-4xl md:text-5xl leading-[0.95] tracking-[-0.03em]">{next.title}</span>
              <span aria-hidden="true" className="w-14 h-14 rounded-full bg-[#0f0f1c] text-white grid place-items-center shrink-0 transition-transform duration-300 group-hover:translate-x-1.5">
                <ArrowRight size={22} />
              </span>
            </span>
          </span>
          <span className="relative block aspect-[16/10]"><ProjectCover project={next} sizes="(min-width: 768px) 40vw, 80vw" /></span>
        </Link>
      </ScrollShift>
    </article>
  );
}
