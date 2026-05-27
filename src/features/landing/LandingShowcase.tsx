import { useEffect, useRef } from 'react';

import type { UNOCardProps } from '@/components/ui';
import { AnimatedUNOCard, UNOCard } from '@/components/ui';
import { animateCardDeal } from '@/lib/gsapAnimations';

const showcaseCards: ReadonlyArray<UNOCardProps> = [
  { variant: 'number', color: 'blue', number: 3 },
  { variant: 'reverse', color: 'red' },
  { variant: 'skip', color: 'green' },
  { variant: 'drawTwo', color: 'yellow' },
];

export default function LandingShowcase() {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (cards.length) {
      animateCardDeal(cards);
    }
  }, []);

  return (
    <section className="landing-showcase grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-5">
        <span className="eyebrow text-brand">Animated UNO showcase</span>
        <h2 className="max-w-3xl text-3xl font-semibold text-slate-50 md:text-4xl">
          Motion-rich card interactions for a premium UNO product landing page.
        </h2>
        <p className="max-w-2xl text-base leading-8 text-slate-300">
          Demonstrating a polished intro experience with deal, hover, and flip animation patterns
          built for presentation and future gameplay polish.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[32px] border border-slate-800 bg-slate-950/80 p-6 shadow-soft">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand/20 to-transparent" />
        <div className="relative space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {showcaseCards.map((card, index) => (
              <div
                key={index}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className="overflow-hidden rounded-[28px]"
              >
                <UNOCard {...card} />
              </div>
            ))}
          </div>

          <div className="rounded-[32px] border border-slate-700 bg-slate-950/95 p-4 shadow-soft">
            <div className="mb-4 flex items-center justify-between gap-3 rounded-[28px] bg-slate-900/80 p-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-brand">
                  Prototype interaction
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-100">
                  3D flip and hover-ready UI
                </p>
              </div>
              <div className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                client-ready
              </div>
            </div>
            <AnimatedUNOCard variant="wild" />
          </div>
        </div>
      </div>
    </section>
  );
}
