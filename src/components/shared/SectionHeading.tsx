import { HeadingLines } from '@/components/shared/HeadingLines';

export function SectionHeading({ line1, line2 }: { line1: string; line2: string }) {
  return <HeadingLines line1={line1} line2={line2} className="mb-8 md:mb-12 text-[clamp(1.9rem,9.6vw,2.25rem)] md:text-[clamp(2.25rem,5.5vw,4.5rem)]" />;
}
