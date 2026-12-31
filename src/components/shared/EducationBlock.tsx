import { DegreeCard } from '@/components/education/DegreeCard';
import { ScrollShift } from '@/components/shared/ScrollShift';

export function AcademicBackground() {
  return (
    <ScrollShift y={90} rotate={3}>
      <DegreeCard withJourney />
    </ScrollShift>
  );
}
