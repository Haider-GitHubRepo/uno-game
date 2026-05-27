import type { GameCard } from '@/types/game';

import { isActionCard, isNumberCard, isWildCard } from './deck';

export interface PlayResult {
  valid: boolean;
  reason?: string;
  updatedHand?: GameCard[];
  updatedDiscardPile?: GameCard[];
}

export function isMatchingColor(card: GameCard, target: GameCard) {
  return card.color === target.color;
}

export function isMatchingNumber(card: GameCard, target: GameCard) {
  return isNumberCard(card) && isNumberCard(target) && card.value === target.value;
}

export function isMatchingActionType(card: GameCard, target: GameCard) {
  return isActionCard(card) && isActionCard(target) && card.type === target.type;
}

export function isWildPlay(card: GameCard) {
  return isWildCard(card);
}

export function canPlayCard(card: GameCard, topDiscard: GameCard): boolean {
  if (isWildPlay(card)) {
    return true;
  }

  if (isWildCard(topDiscard)) {
    return true;
  }

  return (
    isMatchingColor(card, topDiscard) ||
    isMatchingNumber(card, topDiscard) ||
    isMatchingActionType(card, topDiscard)
  );
}

export function getTopDiscard(discardPile: readonly GameCard[]) {
  return discardPile[0] ?? null;
}

export function removeCardFromHand(hand: readonly GameCard[], cardId: string) {
  return hand.filter((card) => card.id !== cardId);
}

export function addCardToDiscardPile(discardPile: readonly GameCard[], card: GameCard) {
  return [card, ...discardPile];
}

export function playCard(
  hand: readonly GameCard[],
  discardPile: readonly GameCard[],
  cardId: string
): PlayResult {
  const card = hand.find((item) => item.id === cardId);

  if (!card) {
    return {
      valid: false,
      reason: 'Card not found in hand.',
    };
  }

  const topDiscard = getTopDiscard(discardPile);
  if (!topDiscard) {
    return {
      valid: false,
      reason: 'Discard pile is empty.',
    };
  }

  if (!canPlayCard(card, topDiscard)) {
    return {
      valid: false,
      reason: 'Card does not match the top discard.',
    };
  }

  return {
    valid: true,
    updatedHand: removeCardFromHand(hand, cardId),
    updatedDiscardPile: addCardToDiscardPile(discardPile, card),
  };
}

export function canPlayFromHand(hand: readonly GameCard[], discardPile: readonly GameCard[]) {
  const topDiscard = getTopDiscard(discardPile);
  if (!topDiscard) {
    return false;
  }

  return hand.some((card) => canPlayCard(card, topDiscard));
}
