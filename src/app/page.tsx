import { Hero } from '@/components/home/Hero';
import { StatsStrip } from '@/components/home/StatsStrip';
import { CapabilityTags } from '@/components/home/CapabilityTags';
import { CareerInterests } from '@/components/home/CareerInterests';
import { HomeSection } from '@/components/home/HomeSection';
import { ProjectStack } from '@/components/home/ProjectStack';
import { ScrollText } from '@/components/shared/ScrollText';
import { TechHighlight } from '@/components/home/TechHighlight';
import { WorkTogether } from '@/components/home/WorkTogether';
import { AchievementsTimeline } from '@/components/shared/AchievementsTimeline';
import { ResearchGrid } from '@/components/shared/ResearchGrid';
import { CertificatesGrid } from '@/components/shared/CertificatesGrid';
import { AcademicBackground } from '@/components/shared/EducationBlock';
import { ExperienceBlock } from '@/components/shared/ExperienceBlock';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { PROFILE } from '@/lib/data';

export default function Home() {
  return (
    // Clips cards that enter from the side, at the screen edge rather than the content edge.
    <div className="overflow-x-clip -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 xl:-mx-10 xl:px-10">
      <Hero />
      <StatsStrip />
      <CapabilityTags />

      <HomeSection id="about" line1="ABOUT" line2="ME">
        <ScrollText paragraphs={PROFILE.bio} className="space-y-6 max-w-3xl text-lg md:text-xl leading-relaxed text-white/90" />
        <CareerInterests />
      </HomeSection>

      <HomeSection id="skill" line1="TECH STACK" line2="HIGHLIGHT" link={{ href: '/skill', label: 'View All Skills' }}>
        <TechHighlight />
      </HomeSection>

      <HomeSection id="projects" line1="RECENT" line2="PROJECTS" link={{ href: '/projects', label: 'View All Projects' }}>
        <ProjectStack limit={3} />
      </HomeSection>

      <HomeSection id="education" line1="ACADEMIC" line2="BACKGROUND" link={{ href: '/education', label: 'Explore Data Science and CS Coursework' }}>
        <AcademicBackground />
      </HomeSection>

      <HomeSection line1="PROFESSIONAL" line2="EXPERIENCE">
        <ScrollShift scale={0.82}>
          <ExperienceBlock />
        </ScrollShift>
      </HomeSection>

      <HomeSection line1="RECORD &" line2="AWARDS">
        <AchievementsTimeline />
      </HomeSection>

      <HomeSection id="research" line1="RESEARCH" line2="AREAS" link={{ href: '/research', label: 'Explore MERIT-RP Research' }}>
        <ResearchGrid limit={2} />
      </HomeSection>

      <HomeSection id="certificates" line1="VERIFIED" line2="LEARNING" link={{ href: '/certificates', label: 'View All Certificates and Achievements' }}>
        <CertificatesGrid />
      </HomeSection>

      <section id="contact" className="py-10 md:py-16">
        <WorkTogether />
      </section>
    </div>
  );
}
