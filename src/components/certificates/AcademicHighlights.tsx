import { ScrollShift } from '@/components/shared/ScrollShift';
import { ACADEMIC_ACHIEVEMENTS } from '@/lib/data';

const PANELS = ['expertise-card-lime', 'expertise-card-violet'];

/** The GPA leads at full size, the two growth notes sit beside it. */
export function AcademicHighlights() {
  const [gpa, ...growth] = ACADEMIC_ACHIEVEMENTS;

  return (
    <section aria-label="Academic achievements" className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
      <ScrollShift y={50} scale={0.9} className="lg:col-span-7">
        <div className="expertise-card-coral rounded-3xl! h-full p-6 md:p-10 flex flex-col justify-between gap-10">
          <p className="relative text-lg md:text-xl font-medium">{gpa.detail}</p>
          <p className="relative font-display font-black text-[clamp(6rem,17vw,14.5rem)] leading-[0.78] tracking-[-0.05em]">{gpa.lead}</p>
        </div>
      </ScrollShift>
      <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">
        {growth.map((item, index) => (
          <ScrollShift key={item.lead} x={90} rotate={4} y={index * 40}>
            <div className={`${PANELS[index % PANELS.length]} rounded-3xl! h-full p-6 md:p-8 flex flex-col justify-between gap-8`}>
              <p className="relative font-display font-black text-3xl md:text-4xl xl:text-5xl leading-none tracking-tight">{item.lead}</p>
              <p className="relative leading-snug md:text-lg">{item.detail}</p>
            </div>
          </ScrollShift>
        ))}
      </div>
    </section>
  );
}
