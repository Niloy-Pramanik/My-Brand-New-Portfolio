import { EXPERIENCE } from '@/lib/data';

export function ExperienceBlock() {
  return (
    <div className="expertise-card-coral p-6 md:p-10">
      <p className="relative font-medium">{EXPERIENCE.arrangement}, {EXPERIENCE.status.toLowerCase()}</p>
      <h2 className="relative font-display font-black text-4xl md:text-6xl leading-none tracking-tight mt-14 md:mt-24">{EXPERIENCE.company}</h2>
      <p className="relative text-lg md:text-xl mt-3">{EXPERIENCE.position}</p>
    </div>
  );
}
