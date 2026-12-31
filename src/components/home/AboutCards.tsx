import { BookOpen, Check, Search } from 'lucide-react';
import { JourneyChart } from '@/components/home/JourneyChart';
import { Live } from '@/components/shared/Live';
import { Reveal } from '@/components/shared/Reveal';
import { ScrollText } from '@/components/shared/ScrollText';
import { WindowCard } from '@/components/shared/WindowCard';
import { ABOUT } from '@/lib/data';
import { GOLD, VIOLET } from '@/lib/palette';

const STEP_ICONS = [Search, BookOpen, Check];

/** The bio as three cards: who I am, how I got here, how I work. */
export function AboutCards() {
  return (
    <div className="@container compact">
      <WindowCard color={VIOLET} className="px-5 pt-6 pb-10 @2xl:px-8 @2xl:pt-7 @2xl:pb-11">
        <ScrollText
          paragraphs={[ABOUT.intro]}
          marks={ABOUT.introMarks}
          className="font-display font-extrabold text-[1.25rem] @2xl:text-2xl @4xl:text-[1.625rem] leading-[1.3] tracking-[-0.03em]"
        />
      </WindowCard>

      <div className="mt-5 grid grid-cols-1 @3xl:grid-cols-2 gap-5">
        <Reveal from="left" className="min-w-0">
          <article className="outline-card">
            <div className="outline-card__block flex flex-col px-5 pt-6 pb-10 @2xl:px-6" style={{ backgroundColor: GOLD }}>
              <JourneyChart {...ABOUT.journey.chart} />
              <h3 className="font-display font-extrabold text-2xl leading-none tracking-[-0.03em] mt-5">{ABOUT.journey.title}</h3>
              <p className="text-[15px] font-medium leading-[1.6] mt-3">{ABOUT.journey.text}</p>
            </div>
            <span aria-hidden="true" className="outline-card__line" />
          </article>
        </Reveal>

        <Reveal from="right" className="min-w-0">
          <article className="outline-card">
            <div className="outline-card__block flex flex-col px-5 pt-6 pb-10 @2xl:px-6 bg-sawad-card-dark text-white">
              <h3 className="font-display font-extrabold text-2xl leading-none tracking-[-0.03em]">{ABOUT.approach.title}</h3>
              <p className="text-[15px] text-sawad-muted-strong leading-[1.6] mt-3">{ABOUT.approach.lead}</p>
              <ol className="my-auto py-2.5">
                {ABOUT.approach.steps.map((step, index) => {
                  const Icon = STEP_ICONS[index];
                  return (
                    <li key={step} className="border-b border-white/10 last:border-0">
                      <Live zone="row" className="flex items-center gap-3.5 py-2 @3xl:py-6">
                        <span className="about-step__tile"><Icon size={18} strokeWidth={2.2} aria-hidden="true" /></span>
                        <span className="about-step__label font-display font-bold text-[1.0625rem] leading-tight tracking-tight">{step}</span>
                      </Live>
                    </li>
                  );
                })}
              </ol>
              <p className="text-[15px] text-sawad-muted-strong leading-[1.6]">{ABOUT.approach.close}</p>
            </div>
            <span aria-hidden="true" className="outline-card__line" />
          </article>
        </Reveal>
      </div>
    </div>
  );
}
