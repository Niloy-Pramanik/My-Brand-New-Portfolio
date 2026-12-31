import Image from 'next/image';
import { GraduationArt } from '@/components/education/GraduationArt';
import { FolderFrame } from '@/components/shared/FolderFrame';
import { EDUCATION } from '@/lib/data';
import { LIME } from '@/lib/palette';

const FACTS = [
  { term: 'Major', detail: EDUCATION.major },
  { term: 'Status', detail: EDUCATION.status },
  { term: 'Expected graduation', detail: EDUCATION.graduationEstimate.replace('Expected graduation: ', '') },
  { term: 'Location', detail: EDUCATION.location },
];

/** The whole degree in one folder. `withJourney` adds the study summary where the page does not already show it. */
export function DegreeCard({ withJourney = false }: { withJourney?: boolean }) {
  return (
    <div className="group">
      <FolderFrame label="UIU" panel="light">
        <div className="text-[#1a1a2e]" style={{ backgroundColor: LIME }}>
          <div className="px-5 @2xl:px-10 pt-6 @2xl:pt-10 pb-7 @2xl:pb-10 grid @2xl:grid-cols-[minmax(0,1fr)_34%] gap-x-10 @2xl:items-center">
            <GraduationArt className="w-[46%] @2xl:w-full ml-auto @2xl:order-2 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-2" />
            <div className="mt-6 @2xl:mt-12">
              <h2 className="font-display font-extrabold text-[clamp(1.65rem,5.4cqw,3.1rem)] leading-none tracking-[-0.03em] text-balance">{EDUCATION.degree}</h2>
              <div className="flex items-center gap-3 mt-5 @2xl:mt-7">
                <span className="w-12 h-12 shrink-0 rounded-xl bg-white flex items-center justify-center">
                  <Image src={EDUCATION.logo} alt="" width={36} height={33} />
                </span>
                <p className="font-semibold leading-tight">{EDUCATION.university}</p>
              </div>
              {withJourney && <p className="leading-relaxed mt-5 @2xl:mt-7">{EDUCATION.journey}</p>}
            </div>
          </div>
          <dl className="bg-[#1a1a2e] text-white px-5 @2xl:px-10 py-6 @2xl:py-8 grid grid-cols-2 @3xl:grid-cols-4 gap-x-6 gap-y-5">
            {FACTS.map((fact) => (
              <div key={fact.term}>
                <dt className="text-sm text-[#d4ef6d]">{fact.term}</dt>
                <dd className="font-display font-bold text-base @2xl:text-lg leading-tight mt-1">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </FolderFrame>
    </div>
  );
}
