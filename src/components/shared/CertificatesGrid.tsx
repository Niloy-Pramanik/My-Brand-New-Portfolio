import { CertificateFolder } from '@/components/certificates/CertificateFolder';
import { Reveal } from '@/components/shared/Reveal';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { CERTIFICATES } from '@/lib/data';

/** Swipe rail on phones, columns settling at different speeds from tablet up. */
export function CertificatesGrid() {
  return (
    <div className="flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:-mx-4 max-md:px-4 max-md:scroll-px-4 scrollbar-none md:grid md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-x-4 md:gap-x-5 gap-y-10">
      {CERTIFICATES.map((certificate, index) => (
        <ScrollShift key={certificate.id} y={30 + (index % 3) * 70} desktopOnly className="max-md:w-[78%] max-md:shrink-0 max-md:snap-start">
          <Reveal>
            <CertificateFolder certificate={certificate} sizes="(min-width: 768px) 300px, 78vw" />
          </Reveal>
        </ScrollShift>
      ))}
    </div>
  );
}
