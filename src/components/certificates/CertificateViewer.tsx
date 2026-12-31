'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Certificate } from '@/lib/data';

interface CertificateViewerProps {
  certificate: Certificate;
  onStep: (direction: 1 | -1) => void;
  onClose: () => void;
}

const roundButton = 'w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#1a1a2e] transition-colors cursor-pointer';

/** Full-size certificate in a native dialog, so Escape and focus handling come from the browser. */
export function CertificateViewer({ certificate, onStep, onClose }: CertificateViewerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={certificate.title}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') onStep(1);
        if (event.key === 'ArrowLeft') onStep(-1);
      }}
      className="viewer m-auto w-[min(94vw,1000px)] max-w-none max-h-[94dvh] rounded-[2rem] bg-sawad-card-dark text-white p-3 md:p-4"
    >
      <div className="relative w-full h-[min(60dvh,620px)] max-sm:h-auto max-sm:aspect-[4/3] rounded-3xl overflow-hidden bg-[#161616]">
        <Image key={certificate.id} src={certificate.image!} alt={`${certificate.title} certificate`} fill sizes="(min-width: 1000px) 970px, 94vw" className="object-contain" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-2 md:px-3 pt-4 pb-1">
        <div className="min-w-0">
          <h3 className="font-display font-extrabold text-xl md:text-2xl leading-tight tracking-tight">{certificate.title}</h3>
          <p className="text-sm text-sawad-muted-strong mt-1">{certificate.issuer}, {certificate.date}</p>
        </div>
        <div className="flex items-center gap-2">
          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#d4ef6d] text-[#0f0f1c] text-sm font-bold hover:bg-white transition-colors"
            >
              {certificate.credentialUrl.startsWith('http') ? 'Verify' : 'Open file'} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          <button type="button" aria-label="Previous certificate" onClick={() => onStep(-1)} className={roundButton}><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" aria-label="Next certificate" onClick={() => onStep(1)} className={roundButton}><ArrowRight size={18} aria-hidden="true" /></button>
          <button type="button" aria-label="Close" onClick={onClose} className={roundButton}><X size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  );
}
