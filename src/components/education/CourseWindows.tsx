import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SubjectArt } from '@/components/education/SubjectArt';
import { Reveal } from '@/components/shared/Reveal';
import { WindowCard } from '@/components/shared/WindowCard';
import { EDUCATION, TOOLS } from '@/lib/data';
import { LIME, SALMON, VIOLET } from '@/lib/palette';

const COLORS = [VIOLET, LIME, SALMON];
const EVIDENCE = new Map(TOOLS.find((group) => group.tier === 'fundamentals')!.items.map((item) => [item.name, item.applied]));

function CourseWindow({ subject, color }: { subject: string; color: string }) {
  const applied = EVIDENCE.get(subject);
  // Skip evidence that only points back to this page.
  const proof = applied && applied.href !== '/education' ? applied : null;

  return (
    <WindowCard color={color} className="relative flex flex-col items-center justify-center text-center px-5 pt-8 pb-12 md:pt-10 md:pb-14">
      <SubjectArt subject={subject} />
      <h4 className="font-display font-extrabold text-2xl md:text-[1.75rem] leading-[1.05] tracking-[-0.03em] text-balance mt-6">{subject}</h4>
      {proof ? (
        <Link
          href={proof.href}
          className={`mt-5 inline-flex items-center gap-1.5 min-h-10 px-5 rounded-full text-sm font-semibold after:absolute after:inset-0 ${color === VIOLET ? 'bg-[#d4ef6d]' : 'bg-[#0f0f1c] text-white'}`}
        >
          {proof.label === 'Awards' ? 'See the award' : `Used in ${proof.label}`}
          <ArrowUpRight size={16} aria-hidden="true" className="live-turn" />
        </Link>
      ) : (
        <p className="mt-5 inline-flex items-center min-h-10 px-5 rounded-full border-[1.5px] border-[#0f0f1c]/70 text-sm font-semibold">Coursework</p>
      )}
    </WindowCard>
  );
}

/** Every fundamentals course in its own window. Each group is a swipe rail on phones. */
export function CourseWindows() {
  return (
    <div className="grid gap-14 md:gap-24">
      {EDUCATION.fundamentals.map((group, groupIndex) => (
        <section key={group.category} aria-labelledby={`${group.icon}-courses`} className="grid grid-cols-1 xl:grid-cols-12 gap-x-10 gap-y-6">
          <div className="xl:col-span-3">
            <Reveal from="left" className="xl:sticky xl:top-32">
              <h3 id={`${group.icon}-courses`} className="font-display font-extrabold text-2xl md:text-3xl leading-[1.05] tracking-tight text-balance">{group.category}</h3>
              <p className="text-sawad-muted-strong mt-2">{group.subjects.length} courses</p>
            </Reveal>
          </div>
          <ul className="xl:col-span-9 -mx-4 px-4 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 scrollbar-none md:mx-0 md:p-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible">
            {group.subjects.map((subject, index) => (
              <Reveal
                as="li"
                key={subject}
                from="tilt"
                delay={(index % 2) * 0.1}
                className="w-[80vw] max-w-80 shrink-0 snap-start md:w-auto md:max-w-none md:odd:last:col-span-2"
              >
                <CourseWindow subject={subject} color={COLORS[groupIndex % COLORS.length]} />
              </Reveal>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
