import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DomainGallery } from '@/components/research/DomainGallery';
import { RelayNetwork } from '@/components/research/RelayNetwork';
import { PageHero } from '@/components/shared/PageHero';
import { PageSection } from '@/components/shared/PageSection';
import { DrawLine, Reveal } from '@/components/shared/Reveal';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { WindowCard } from '@/components/shared/WindowCard';
import { PROJECTS, RESEARCH } from '@/lib/data';
import { pageMetadata } from '@/lib/metadata';
import { CORAL, GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

const REWARD_COLORS = [LIME, SALMON, GOLD, VIOLET, CORAL];

export const metadata = pageMetadata('Research — Niloy Pramanik', 'MERIT-RP research contributions in Q-learning-based WSN relay planning. Conference submission 2217: submitted, acceptance not confirmed.', '/research');

export default function ResearchPage() {
  const sourceCode = PROJECTS.find((project) => project.slug === 'merit-rp')!.link;

  return (
    <div className="page-shell">
      <PageHero line1="RESEARCH" line2="FOCUS" description={RESEARCH.intro} aside={<RelayNetwork />}>
        <Link href="/projects/merit-rp" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-sawad-accent text-white rounded-full font-medium hover:bg-sawad-accent-hover transition-colors">
          MERIT-RP project details <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </PageHero>

      <ScrollShift y={70} scale={0.88}>
        <section className="expertise-card-coral p-6 md:p-12">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-medium">{RESEARCH.project}</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-[2.75rem] leading-[1.05] tracking-tight mt-4 text-balance">{RESEARCH.title}</h2>
            </div>
            <p className="lg:col-span-5 leading-relaxed">{RESEARCH.contribution}</p>
          </div>
        </section>
      </ScrollShift>

      <PageSection line1="INSIDE" line2="THE PLANNER" description="Default configuration of the Q-learning relay planner.">
          <dl className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-8">
            {RESEARCH.figures.map((figure, index) => (
              <Reveal key={figure.label} delay={index * 0.08} className="relative pt-4 last:col-span-2 lg:last:col-span-1">
                <DrawLine />
                <dt className="font-medium">
                  <span className="heading-primary block text-[clamp(3.25rem,7vw,5.5rem)]">{figure.value}</span>
                  <span className="block mt-3 md:mt-4">{figure.label}</span>
                </dt>
                <dd className="text-sm text-sawad-muted-strong leading-snug mt-1.5">{figure.note}</dd>
              </Reveal>
            ))}
          </dl>
        <Reveal className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 lg:items-baseline">
          <h3 className="lg:col-span-4 text-sawad-accent font-medium md:text-lg">What the reward weighs</h3>
          <ul className="lg:col-span-8 flex flex-wrap gap-2 md:gap-2.5 font-display font-bold text-base md:text-xl tracking-tight text-[#0f0f1c]">
            {RESEARCH.rewardTerms.map((term, index) => (
              <Reveal as="li" key={term} from="zoom" delay={0.1 + index * 0.08}>
                <span className="block px-4 py-2.5 md:px-5 md:py-3 rounded-full" style={{ backgroundColor: REWARD_COLORS[index % REWARD_COLORS.length] }}>{term}</span>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </PageSection>

      <PageSection line1="RESEARCH" line2="DOMAINS" description="Six areas that meet inside MERIT-RP.">
        <Reveal><DomainGallery /></Reveal>
      </PageSection>

      <ScrollShift y={80} rotate={-3}>
        <section aria-labelledby="submission-title">
          <WindowCard color={VIOLET} className="flex flex-col items-center text-center px-5 pt-10 pb-14 md:px-12 md:pt-20 md:pb-24">
            <p className="px-4 py-1.5 rounded-full bg-[#d4ef6d] text-sm md:text-base font-semibold">Conference submission {RESEARCH.submission.id}</p>
            <h2 id="submission-title" className="font-display font-extrabold text-[1.625rem] md:text-5xl leading-[1.05] tracking-[-0.03em] mt-6 md:mt-9 max-w-3xl text-balance">{RESEARCH.submission.conference}</h2>
            <p className="mt-5 font-medium">{RESEARCH.submission.status}</p>
            <a href={sourceCode} target="_blank" rel="noopener noreferrer" className="mt-8 md:mt-10 w-full max-w-72 min-h-14 inline-flex items-center justify-center gap-2 rounded-full bg-[#d4ef6d] font-semibold hover:bg-white transition-colors">
              View source code <ArrowUpRight size={18} aria-hidden="true" className="live-turn" />
            </a>
          </WindowCard>
        </section>
      </ScrollShift>
    </div>
  );
}
