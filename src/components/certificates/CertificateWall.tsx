'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CertificateFolder } from '@/components/certificates/CertificateFolder';
import { CertificateViewer } from '@/components/certificates/CertificateViewer';
import { Reveal } from '@/components/shared/Reveal';
import { CERTIFICATES } from '@/lib/data';

const ISSUERS = ['All', ...new Set(CERTIFICATES.map((certificate) => certificate.issuer))];

/** Every certificate, filtered by issuer. Those with an image open at full size. */
export function CertificateWall() {
  const [issuer, setIssuer] = useState('All');
  const [openId, setOpenId] = useState<number | null>(null);
  const shown = CERTIFICATES.filter((certificate) => issuer === 'All' || certificate.issuer === issuer);
  const viewable = shown.filter((certificate) => certificate.image);
  const open = viewable.find((certificate) => certificate.id === openId);

  const step = (direction: 1 | -1) => {
    const index = viewable.findIndex((certificate) => certificate.id === openId);
    setOpenId(viewable[(index + direction + viewable.length) % viewable.length].id);
  };

  return (
    <>
      <Reveal className="mb-8 md:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-none">
        <div role="group" aria-label="Filter by issuer" className="flex gap-2 w-max">
          {ISSUERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={issuer === name}
              onClick={() => setIssuer(name)}
              className="relative min-h-11 px-5 rounded-full bg-white/8 font-medium text-sawad-muted-strong aria-pressed:text-[#0f0f1c] hover:text-white transition-colors cursor-pointer"
            >
              {issuer === name && <motion.span layoutId="issuer-pill" className="absolute inset-0 rounded-full bg-[#d4ef6d]" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((certificate, index) => (
            <motion.li key={certificate.id} layout exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <Reveal from="tilt" delay={(index % 3) * 0.08}>
                <CertificateFolder
                  certificate={certificate}
                  sizes="(min-width: 1024px) 420px, 50vw"
                  onOpen={certificate.image ? () => setOpenId(certificate.id) : undefined}
                />
              </Reveal>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {open && <CertificateViewer certificate={open} onStep={step} onClose={() => setOpenId(null)} />}
    </>
  );
}
