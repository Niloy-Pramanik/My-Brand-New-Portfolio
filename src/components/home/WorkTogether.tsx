'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Smile } from 'lucide-react';
import { StickerTrail } from '@/components/home/StickerTrail';
import { maskVariants, useReveal, VIEWPORT_OFFSET } from '@/lib/animations';
import { PROFILE } from '@/lib/data';

const popVariants = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { type: 'spring' as const, stiffness: 220, damping: 16, delay: 0.35 } },
};

/** Closing call to action: portrait tucked between two headline lines, stickers under the mouse. */
export function WorkTogether() {
  const { revealVariants } = useReveal();

  return (
    <StickerTrail className="@container">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_OFFSET}
        className="min-h-[30rem] md:min-h-[42rem] py-16 flex flex-col items-center justify-center text-center"
      >
        <motion.p variants={revealVariants} className="flex items-center gap-2.5 text-sawad-muted-strong md:text-lg">
          <Smile size={22} aria-hidden="true" className="text-[#7772ff]" /> Have a project in mind?
        </motion.p>

        <h2 aria-label="Let’s Work Together" className="relative isolate mt-10 md:mt-16 text-[clamp(2.5rem,13.4cqw,10rem)] whitespace-nowrap">
          <span aria-hidden="true" className="block overflow-clip">
            <motion.span variants={maskVariants} className="heading-primary block">LET&rsquo;S <span className="text-[#7772ff]">WORK</span></motion.span>
          </span>
          <span aria-hidden="true" className="absolute z-1 left-1/2 top-[47%] w-[1.36em] -translate-x-1/2 -translate-y-1/2">
            <motion.span variants={popVariants} className="relative block aspect-square rounded-full overflow-hidden bg-sawad-accent">
              <span className="absolute w-[190%] aspect-[3/4] -left-[34%] -top-[27%]">
                <Image src={PROFILE.heroImage} alt="" fill sizes="320px" className="object-cover mix-blend-multiply grayscale brightness-110" />
              </span>
            </motion.span>
          </span>
          <span aria-hidden="true" className="relative z-2 block overflow-clip mt-[0.3em]">
            <motion.span variants={maskVariants} className="heading-primary block">TOGETHER</motion.span>
          </span>
        </h2>

        <motion.div variants={revealVariants} className="relative z-5 mt-12 md:mt-20">
          <Link
            href="/contact"
            className="inline-flex px-10 md:px-12 py-5 rounded-full border-[1.5px] border-[#d4ef6d] bg-[#d4ef6d] text-[#0f0f1c] text-sm font-bold uppercase tracking-[0.07em] leading-none hover:bg-transparent hover:text-[#d4ef6d] hover:-rotate-4 transition duration-200"
          >
            Get in touch
          </Link>
        </motion.div>
      </motion.div>
    </StickerTrail>
  );
}
