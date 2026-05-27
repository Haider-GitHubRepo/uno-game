import { gsap } from 'gsap';

const hoverEnter = {
  y: -10,
  scale: 1.03,
  boxShadow: '0 30px 90px rgba(15, 23, 42, 0.24)',
  duration: 0.26,
  ease: 'power3.out',
};

const hoverLeave = {
  y: 0,
  scale: 1,
  boxShadow: '0 22px 50px rgba(15, 23, 42, 0.18)',
  duration: 0.28,
  ease: 'power3.out',
};

export function attachCardHoverAnimation(card: HTMLElement) {
  const handleEnter = () => gsap.to(card, hoverEnter);
  const handleLeave = () => gsap.to(card, hoverLeave);

  card.addEventListener('mouseenter', handleEnter);
  card.addEventListener('mouseleave', handleLeave);
  card.addEventListener('focus', handleEnter);
  card.addEventListener('blur', handleLeave);

  return () => {
    card.removeEventListener('mouseenter', handleEnter);
    card.removeEventListener('mouseleave', handleLeave);
    card.removeEventListener('focus', handleEnter);
    card.removeEventListener('blur', handleLeave);
  };
}

export function animateCardFlip(card: HTMLElement, showFront: boolean) {
  return gsap.to(card, {
    rotationY: showFront ? 0 : 180,
    duration: 0.72,
    ease: 'power2.inOut',
    transformPerspective: 1200,
    force3D: true,
  });
}

export function animateCardDeal(cards: HTMLElement[]) {
  return gsap.from(cards, {
    opacity: 0,
    y: -140,
    rotation: (index) => index * 8 - cards.length * 3,
    scale: 0.78,
    duration: 0.72,
    ease: 'back.out(1.1)',
    stagger: 0.1,
    transformOrigin: 'center center',
    force3D: true,
  });
}

export function animateCardStack(cards: HTMLElement[]) {
  return gsap.to(cards, {
    x: 0,
    y: (index) => -index * 10,
    rotation: (index) => (index % 2 === 0 ? 3 : -3),
    scale: (index) => 1 - index * 0.01,
    zIndex: (index) => cards.length - index,
    duration: 0.55,
    ease: 'power3.out',
    stagger: 0.04,
    force3D: true,
  });
}

export function animateCardSpread(cards: HTMLElement[]) {
  return gsap.to(cards, {
    x: (index) => index * 54,
    y: (index) => (index % 2 === 0 ? -6 : 6),
    rotation: (index) => index * 4 - 10,
    scale: 1,
    zIndex: (index) => index,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.05,
    force3D: true,
  });
}
