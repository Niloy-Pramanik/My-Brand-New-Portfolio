'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { CERTIFICATES, type Certificate } from '@/lib/data';

/** Resting pose, and how much further each sheet travels as the page scrolls. */
const POSES = [
  { rotate: -8, x: -16, y: 8, spread: { rotate: -14, x: -20 } },
  { rotate: 5, x: 14, y: -6, spread: { rotate: 13, x: 20 } },
  { rotate: -2, x: 0, y: 4, spread: { rotate: 2, x: 0 } },
];
const FANNED = CERTIFICATES.filter((certificate) => certificate.image && certificate.credentialUrl?.startsWith('http')).slice(0, POSES.length);

function Sheet({ certificate, pose, index, progress }: { certificate: Certificate; pose: (typeof POSES)[number]; index: number; progress: MotionValue<number> }) {
  const rotate = useTransform(progress, [0, 1], [0, pose.spread.rotate]);
  const x = useTransform(progress, [0, 1], ['0%', `${pose.spread.x}%`]);

  return (
    <motion.div style={{ rotate, x }} className="scrub absolute inset-0">
      <motion.div
        initial={{ rotate: 0, x: '0%', y: '30%', opacity: 0 }}
        animate={{ rotate: pose.rotate, x: `${pose.x}%`, y: `${pose.y}%`, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.25 + index * 0.12 }}
        className="absolute inset-0 rounded-xl overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
      >
        <Image src={certificate.image!} alt="" fill loading="eager" sizes="(min-width: 1024px) 460px, 74vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

/** Decorative stack that deals itself out, then spreads with the scroll. */
export function CertificateFan() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 30%', 'end start'] });

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto w-[74%] md:w-[70%] aspect-video my-6 lg:my-10">
      {FANNED.map((certificate, index) => (
        <Sheet key={certificate.id} certificate={certificate} pose={POSES[index]} index={index} progress={scrollYProgress} />
      ))}
    </div>
  );
}
