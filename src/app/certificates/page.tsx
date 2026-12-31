import { AcademicHighlights } from '@/components/certificates/AcademicHighlights';
import { AwardStack } from '@/components/certificates/AwardStack';
import { CertificateFan } from '@/components/certificates/CertificateFan';
import { CertificateWall } from '@/components/certificates/CertificateWall';
import { PageHero } from '@/components/shared/PageHero';
import { PageSection } from '@/components/shared/PageSection';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Certificates and Achievements — Niloy Pramanik', 'Academic growth, consecutive scholarships, project awards and certifications in Python and professional communication.', '/certificates');

export default function CertificatesPage() {
  return (
    <div className="page-shell">
      <PageHero
        line1="LEARNING &"
        line2="ACHIEVEMENTS"
        description="Project awards, academic milestones and certifications in Python and professional communication."
        aside={<CertificateFan />}
      />

      <AcademicHighlights />

      <PageSection line1="PROJECT" line2="AWARDS">
        <AwardStack />
      </PageSection>

      <PageSection line1="VERIFIED" line2="LEARNING" description="Open a certificate to see it at full size.">
        <CertificateWall />
      </PageSection>
    </div>
  );
}
