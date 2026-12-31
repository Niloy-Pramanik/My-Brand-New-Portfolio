import Image from 'next/image';
import { Award } from 'lucide-react';
import { FolderFrame } from '@/components/shared/FolderFrame';
import type { Certificate } from '@/lib/data';

const BLANK_COVERS = ['expertise-card-gold', 'expertise-card-coral'];
const SHORT_ISSUERS: Record<string, string> = {
  'United International University': 'UIU',
  'Grameenphone Academy': 'Grameenphone',
};

interface CertificateFolderProps {
  certificate: Certificate;
  sizes: string;
  /** Opens a viewer in place of following the credential link. */
  onOpen?: () => void;
}

export function CertificateFolder({ certificate, sizes, onOpen }: CertificateFolderProps) {
  return (
    <article className="group relative w-full">
      <FolderFrame label={SHORT_ISSUERS[certificate.issuer] ?? certificate.issuer} arrow={Boolean(certificate.credentialUrl)}>
        {certificate.image ? (
          <Image
            src={certificate.image}
            alt=""
            fill
            sizes={sizes}
            className="object-cover scale-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.09]"
          />
        ) : (
          <div aria-hidden="true" className={`${BLANK_COVERS[certificate.id % BLANK_COVERS.length]} h-full rounded-none! flex items-center justify-center`}>
            <Award strokeWidth={1.3} className="relative w-[26%] h-auto" />
          </div>
        )}
      </FolderFrame>
      <div className="px-1 pt-3 sm:pt-4">
        <h3 className="font-display font-bold text-base sm:text-xl leading-tight tracking-tight text-balance">{certificate.title}</h3>
        <p className="text-xs sm:text-sm text-sawad-muted-strong leading-snug mt-1">{certificate.issuer}</p>
        <p className="text-xs sm:text-sm text-sawad-muted mt-0.5">{certificate.date}</p>
      </div>
      {onOpen ? (
        <button type="button" onClick={onOpen} aria-label={`Open ${certificate.title} certificate`} className="absolute inset-0 rounded-3xl cursor-zoom-in" />
      ) : certificate.credentialUrl && (
        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${certificate.title} credential`}
          className="absolute inset-0 rounded-3xl"
        />
      )}
    </article>
  );
}
