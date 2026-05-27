import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';

import { animateCardDeal, animateCardSpread, animateCardStack } from '@/lib/gsapAnimations';

import AnimatedUNOCard from './AnimatedUNOCard';
import UNOCard from './UNOCard';

const meta: Meta<typeof AnimatedUNOCard> = {
  title: 'UI/UNOCard Motion',
  component: AnimatedUNOCard,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AnimatedUNOCard>;

const cardVariants = [
  { variant: 'number', color: 'blue', number: 5 },
  { variant: 'reverse', color: 'red' },
  { variant: 'skip', color: 'green' },
  { variant: 'drawTwo', color: 'yellow' },
  { variant: 'wild' },
] as const;

function DealDemo() {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (cards.length) {
      animateCardDeal(cards);
    }
  }, []);

  return (
    <div className="grid gap-4 sm:grid-cols-5">
      {cardVariants.map((variantProps, index) => (
        <div
          key={index}
          ref={(element) => {
            cardRefs.current[index] = element;
          }}
          className="inline-block"
        >
          <UNOCard {...variantProps} />
        </div>
      ))}
    </div>
  );
}

function StackDemo() {
  const [stacked, setStacked] = useState(true);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (!cards.length) return;

    if (stacked) {
      animateCardStack(cards);
    } else {
      animateCardSpread(cards);
    }
  }, [stacked]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-100 transition hover:bg-slate-700"
          onClick={() => setStacked((value) => !value)}
        >
          {stacked ? 'Spread Stack' : 'Stack Cards'}
        </button>
      </div>
      <div className="relative h-[340px] w-[280px]">
        {cardVariants.map((variantProps, index) => (
          <div
            key={index}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className="absolute left-0 top-0 w-full"
          >
            <UNOCard {...variantProps} />
          </div>
        ))}
      </div>
    </div>
  );
}

function HoverDemo() {
  return (
    <div className="inline-block">
      <AnimatedUNOCard variant="number" color="green" number={8} />
    </div>
  );
}

export const HoverAnimation: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="max-w-xl text-slate-300">
        Hover over the card to see the GSAP-powered lift effect. The motion feels smooth, tactile,
        and polished.
      </p>
      <HoverDemo />
    </div>
  ),
};

export const DealAnimation: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="max-w-xl text-slate-300">
        Cards animate in from a dealing angle using staggered motion and springy easing.
      </p>
      <DealDemo />
    </div>
  ),
};

export const FlipAnimation: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="max-w-xl text-slate-300">
        Click the card to flip it and reveal the prototype reverse face with a smooth 3D rotation.
      </p>
      <AnimatedUNOCard variant="wild" />
    </div>
  ),
};

export const StackAnimation: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="max-w-xl text-slate-300">
        Toggle the stack layout to see cards settle into a layered, premium stack animation.
      </p>
      <StackDemo />
    </div>
  ),
};
