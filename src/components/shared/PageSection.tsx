import { HeadingLines } from '@/components/shared/HeadingLines';
import { Reveal } from '@/components/shared/Reveal';

interface PageSectionProps {
  line1: string;
  line2: string;
  description?: string;
  children: React.ReactNode;
}

/** Inner-page section: the home two-tone heading, one step smaller than the page title. */
export function PageSection({ line1, line2, description, children }: PageSectionProps) {
  return (
    <section className="py-12 md:py-20">
      <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-10">
        <HeadingLines line1={line1} line2={line2} className="flex-1 min-w-0 text-[clamp(1.875rem,4vw,3.25rem)]" />
        {description && <Reveal from="right"><p className="text-sawad-muted-strong leading-relaxed max-w-sm max-md:mx-auto max-md:text-center text-pretty">{description}</p></Reveal>}
      </div>
      {children}
    </section>
  );
}
