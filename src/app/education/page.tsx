import { CourseCards } from '@/components/education/CourseCards';
import { CourseWindows } from '@/components/education/CourseWindows';
import { DegreeCard } from '@/components/education/DegreeCard';
import { PageHero } from '@/components/shared/PageHero';
import { PageSection } from '@/components/shared/PageSection';
import { DrawLine, Reveal } from '@/components/shared/Reveal';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { ACADEMIC_ACHIEVEMENTS, EDUCATION } from '@/lib/data';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Education — Niloy Pramanik', 'Final-year CSE student at UIU, majoring in Data Science. University background, specialization courses and computer science fundamentals.', '/education');

export default function EducationPage() {
  const [gpa, ...growth] = ACADEMIC_ACHIEVEMENTS;

  return (
    <div className="page-shell">
      <PageHero line1="ACADEMIC" line2="BACKGROUND" description={EDUCATION.journey} aside={<DegreeCard />} />

      <PageSection line1="DATA SCIENCE" line2="MAJOR" description="Academic specialization coursework.">
        <CourseCards />
      </PageSection>

      <section aria-label="Academic progress" className="py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 lg:items-end">
          <div className="lg:col-span-7">
            <ScrollShift scale={0.55} origin="origin-bottom-left">
              <p className="heading-primary text-[clamp(6rem,19vw,17rem)] leading-[0.8]!">{gpa.lead}</p>
            </ScrollShift>
            <Reveal><p className="text-sawad-muted-strong md:text-lg mt-5 md:mt-8">{gpa.detail}</p></Reveal>
          </div>
          <dl className="lg:col-span-5 grid gap-6">
            {growth.map((item) => (
              <div key={item.lead} className="relative pt-5">
                <DrawLine />
                <dt className="font-display font-extrabold text-2xl md:text-3xl leading-none tracking-tight">{item.lead}</dt>
                <dd className="text-sawad-muted-strong leading-relaxed mt-2">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PageSection line1="CS" line2="FUNDAMENTALS" description="Foundational knowledge developed through university coursework.">
        <CourseWindows />
      </PageSection>
    </div>
  );
}
