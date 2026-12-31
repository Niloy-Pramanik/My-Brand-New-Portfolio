import { ArrowRight, Layers, Layout } from 'lucide-react';
import Link from 'next/link';
import { ScrollShift } from '@/components/shared/ScrollShift';

const INTERESTS = [
  {
    icon: <Layers size={28} strokeWidth={1.5} />,
    title: 'WSN, REINFORCEMENT LEARNING, SECURITY',
    href: '/research',
    variant: 'coral' as const,
    from: -1,
  },
  {
    icon: <Layout size={28} strokeWidth={1.5} />,
    title: 'SOFTWARE ENGINEERING & APPLIED AI',
    href: '/skill',
    variant: 'lime' as const,
    from: 1,
  },
];

/** Two entry points that close in from either side as they scroll up. */
export function CapabilityTags() {
  return (
    <section className="py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {INTERESTS.map((item) => (
          <ScrollShift key={item.title} className="@container" x={item.from * 90} rotate={item.from * 5}>
            <Link
              href={item.href}
              className={`expertise-card-${item.variant} rounded-[1.75rem]! h-full p-5 @[19rem]:p-6 @[24rem]:p-7 min-h-[200px] flex flex-col justify-between group`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-black/10 mb-8">
                {item.icon}
              </div>
              <div className="relative flex items-end justify-between gap-3">
                <h3 className="font-display font-extrabold text-base @[19rem]:text-lg @[24rem]:text-xl leading-tight text-balance">
                  {item.title}
                </h3>
                <span aria-hidden="true" className="w-11 h-11 flex items-center justify-center rounded-full bg-[#1a1a2e] text-white shrink-0">
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </ScrollShift>
        ))}
      </div>
    </section>
  );
}
