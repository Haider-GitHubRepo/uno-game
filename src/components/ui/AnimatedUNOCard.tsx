import { useEffect, useRef, useState } from 'react';

import { animateCardFlip, attachCardHoverAnimation } from '@/lib/gsapAnimations';

import UNOCard from './UNOCard';
import type { UNOCardProps } from './UNOCard';

export default function AnimatedUNOCard(props: UNOCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [showFront, setShowFront] = useState(true);

  useEffect(() => {
    if (!cardRef.current) return undefined;
    return attachCardHoverAnimation(cardRef.current);
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    animateCardFlip(cardRef.current, showFront);
  }, [showFront]);

  return (
    <button
      type="button"
      ref={cardRef}
      onClick={() => setShowFront((value) => !value)}
      className="gsap-card-wrapper inline-block appearance-none rounded-[30px] border-none bg-transparent p-0 text-left"
      style={{ perspective: 1400, width: '100%', maxWidth: 260 }}
      aria-label="Animated UNO card"
      title="Click to flip"
    >
      <div className="gsap-card-inner relative w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="gsap-card-face absolute inset-0"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <UNOCard {...props} />
        </div>
        <div
          className="gsap-card-face absolute inset-0 flex items-center justify-center rounded-[28px] border border-white/10 bg-slate-950/95 text-center text-sm font-semibold uppercase tracking-[0.26em] text-slate-100"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="px-4 py-6">
            <p className="mb-2 text-xs text-slate-400">UNO Prototype Back</p>
            <p className="text-xl text-white">Motion Ready</p>
          </div>
        </div>
      </div>
    </button>
  );
}
