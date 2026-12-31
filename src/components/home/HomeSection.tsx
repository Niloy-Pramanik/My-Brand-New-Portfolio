import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';

interface HomeSectionProps {
  id?: string;
  line1: string;
  line2: string;
  link?: { href: string; label: string };
  children: React.ReactNode;
}

export function HomeSection({ id, line1, line2, link, children }: HomeSectionProps) {
  return (
    <section id={id} className="py-10 md:py-16">
      <SectionHeading line1={line1} line2={line2} />
      {children}
      {link && (
        <Reveal className="mt-10 max-md:text-center">
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold rounded-full border border-white/15 text-sawad-muted-strong hover:bg-sawad-accent hover:border-sawad-accent hover:text-white transition-colors duration-300"
          >
            {link.label}
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </section>
  );
}
