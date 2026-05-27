import type {
  ActionCard,
  CardColor,
  CardValue,
  GameCard,
  NumberCard,
  WildCard,
} from '@/types/game';
import {
  UNO_ACTION_CARD_TYPES,
  UNO_CARD_COLORS,
  UNO_WILD_CARD_TYPE,
  UNO_WILD_DRAW_FOUR_CARD_TYPE,
} from '@/types/game';

export const STANDARD_UNO_DECK_SIZE = 108;

function createCardId(card: Pick<GameCard, 'type' | 'color'>, suffix: string) {
  return `${card.type}-${card.color}-${suffix}`;
}

export function createNumberCards(color: CardColor): NumberCard[] {
  const zeroCard: NumberCard = {
    id: createCardId({ type: 'number', color }, '0-0'),
    type: 'number',
    color,
    value: 0,
  };

  const numberCards: NumberCard[] = [zeroCard];

  for (const value of [1, 2, 3, 4, 5, 6, 7, 8, 9] as CardValue[]) {
    numberCards.push(
      {
        id: createCardId({ type: 'number', color }, `${value}-1`),
        type: 'number',
        color,
        value,
      },
      {
        id: createCardId({ type: 'number', color }, `${value}-2`),
        type: 'number',
        color,
        value,
      }
    );
  }

  return numberCards;
}

export function createActionCards(color: CardColor): ActionCard[] {
  const cards: ActionCard[] = [];

  for (const actionType of UNO_ACTION_CARD_TYPES) {
    cards.push(
      {
        id: createCardId({ type: actionType, color }, '1'),
        type: actionType,
        color,
      },
      {
        id: createCardId({ type: actionType, color }, '2'),
        type: actionType,
        color,
      }
    );
  }

  return cards;
}

export function createWildCards(): WildCard[] {
  return Array.from({ length: 4 }, (_, index) => ({
    id: createCardId({ type: UNO_WILD_CARD_TYPE, color: 'black' }, String(index + 1)),
    type: UNO_WILD_CARD_TYPE,
    color: 'black',
  }));
}

export function createWildDrawFourCards(): WildCard[] {
  return Array.from({ length: 4 }, (_, index) => ({
    id: createCardId({ type: UNO_WILD_DRAW_FOUR_CARD_TYPE, color: 'black' }, String(index + 1)),
    type: UNO_WILD_DRAW_FOUR_CARD_TYPE,
    color: 'black',
  }));
}

export function createFullUnoDeck(): GameCard[] {
  const cards = UNO_CARD_COLORS.flatMap((color) => [
    ...createNumberCards(color),
    ...createActionCards(color),
  ]);

  return [...cards, ...createWildCards(), ...createWildDrawFourCards()];
}

export function shuffleDeck(deck: readonly GameCard[]): GameCard[] {
  const result = [...deck];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export function drawCard(deck: readonly GameCard[]): { card: GameCard | null; deck: GameCard[] } {
  if (deck.length === 0) {
    return { card: null, deck: [] };
  }

  const [card, ...remaining] = deck;
  return { card, deck: remaining };
}

export function drawCards(deck: readonly GameCard[], count: number) {
  const normalizedCount = Math.max(0, Math.floor(count));
  const drawn = deck.slice(0, normalizedCount);
  const remainingDeck = deck.slice(normalizedCount);

  return { drawn, deck: remainingDeck };
}

export function isNumberCard(card: GameCard): card is NumberCard {
  return card.type === 'number';
}

export function isActionCard(card: GameCard): card is ActionCard {
  return UNO_ACTION_CARD_TYPES.includes(card.type as ActionCard['type']);
}

export function isWildCard(card: GameCard): card is WildCard {
  return card.type === UNO_WILD_CARD_TYPE || card.type === UNO_WILD_DRAW_FOUR_CARD_TYPE;
}

export function isValidUnoDeck(deck: readonly GameCard[]): boolean {
  return deck.length === STANDARD_UNO_DECK_SIZE;
}
