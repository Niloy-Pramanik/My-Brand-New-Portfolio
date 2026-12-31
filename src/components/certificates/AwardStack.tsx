import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CardStack } from '@/components/shared/CardStack';
import { ACHIEVEMENTS } from '@/lib/data';
import { GOLD, LIME, SALMON } from '@/lib/palette';

const COLORS = [GOLD, LIME, SALMON];
const linkClass = 'inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[#1a1a2e] text-white text-sm font-medium hover:bg-white hover:text-[#1a1a2e] transition-colors';

export function AwardStack() {
  return (
    <CardStack>
      {ACHIEVEMENTS.map((award, index) => (
        <article
          key={award.id}
          className="group rounded-[2rem] p-3 md:p-4 flex flex-col @4xl:grid @4xl:grid-cols-12 text-[#1a1a2e] shadow-[0_-10px_40px_rgba(0,0,0,0.28)]"
          style={{ backgroundColor: COLORS[index % COLORS.length] }}
        >
          <div className="relative aspect-[16/10] @lg:aspect-[2/1] @2xl:aspect-[5/2] @4xl:aspect-video rounded-3xl overflow-hidden @4xl:col-span-7">
            <Image
              src={award.image}
              alt={`${award.title} award presentation`}
              fill
              sizes="(min-width: 1024px) 780px, 92vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col px-3 pt-5 pb-3 @4xl:col-span-5 @4xl:pl-10 @4xl:pr-6 @4xl:py-6">
            <p className="font-semibold md:text-lg">{award.badge}</p>
            <h3 className="font-display font-extrabold text-3xl @4xl:text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none tracking-tight text-balance mt-2 @4xl:mt-4">{award.title}</h3>
            <p className="leading-relaxed mt-3 @4xl:mt-6">{award.description}</p>
            <div className="flex flex-wrap gap-2 mt-auto pt-5 empty:hidden">
              {award.certificateImage && (
                <a href={award.certificateImage} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Award certificate <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {award.title.includes('FYDP') && (
                <Link href="/research" className={linkClass}>
                  Related research <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </CardStack>
  );
}
