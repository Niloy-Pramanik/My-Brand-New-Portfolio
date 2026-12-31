import Link from 'next/link';
import { ArrowRight, Box } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { CONCEPT_ICONS } from '@/components/skill/conceptIcons';
import { slugify, type ToolGroup } from '@/lib/data';

/** Dedicated panel for CS fundamentals. Each card turns coral and shows where the subject was applied. */
export function FundamentalsCard({ group }: { group: ToolGroup }) {
  return (
    <Reveal>
      <section id={slugify(group.category)} className="panel-light rounded-3xl! scroll-mt-28 p-3 md:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-3">
          <div className="p-3 md:p-4 flex flex-col justify-between gap-3 md:gap-5">
            <h2 className="font-display font-black uppercase text-[1.6rem] md:text-[2rem] xl:text-[1.55rem] 2xl:text-[1.8rem] leading-[0.95] tracking-[-0.03em]">
              CS <span className="block text-[#1a1a2e]/30">Fundamentals</span>
            </h2>
            <p className="text-[#1a1a2e]/75 leading-snug">{group.description}</p>
          </div>
          {group.items.map((item) => {
            const Icon = CONCEPT_ICONS[item.name] ?? Box;
            return (
              <Link
                key={item.name}
                href={item.applied?.href ?? '/education'}
                className="swap-host group rounded-2xl bg-[#efeff3] text-[#1a1a2e] p-3.5 md:p-5 md:min-h-52 flex md:flex-col gap-3.5 md:gap-0 transition-[background-color,translate,box-shadow] duration-300 ease-out hover:bg-sawad-coral focus-visible:bg-sawad-coral hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(26,26,46,0.22)]"
              >
                <span className="flex items-start justify-between shrink-0">
                  <Icon size={30} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-300 group-hover:scale-110" />
                  <ArrowRight size={20} aria-hidden="true" className="hidden md:block opacity-40 transition-[opacity,translate] duration-300 group-hover:opacity-100 group-hover:translate-x-1" />
                </span>
                <span className="block md:mt-auto md:pt-6">
                  <span className="block font-display font-extrabold text-lg md:text-xl leading-[1.05] tracking-tight text-balance">{item.name}</span>
                  <span className="swap mt-1.5 md:mt-2.5 text-sm leading-snug md:min-h-[3.75rem]">
                    <span>{item.description}</span>
                    {item.applied && (
                      <span className="font-medium">
                        {item.applied.text} <span className="underline underline-offset-4 decoration-1">{item.applied.label}</span>
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}
