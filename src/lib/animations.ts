export const VIEWPORT_OFFSET = { once: true, margin: '-10% 0px' };

const EASE = [0.22, 1, 0.36, 1] as const;

// Reduced motion is handled once by <MotionProvider>, which drops the transform
// on the client. Branching here instead makes server and client markup differ.
const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

/** Slides up inside an `overflow-clip` parent. */
export const maskVariants = {
  hidden: { y: '105%' },
  visible: { y: '0%', transition: { duration: 0.8, ease: EASE } },
};

export function useReveal() {
  return { revealVariants, containerVariants };
}
