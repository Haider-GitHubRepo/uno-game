export const UNO_CARD_COLORS = ['red', 'yellow', 'blue', 'green'] as const;
export const UNO_WILD_COLOR = 'black' as const;

export type CardColor = (typeof UNO_CARD_COLORS)[number];
export type WildCardColor = typeof UNO_WILD_COLOR;
export type GameCardColor = CardColor | WildCardColor;

export type CardValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const UNO_ACTION_CARD_TYPES = ['reverse', 'skip', 'drawTwo'] as const;
export const UNO_WILD_CARD_TYPE = 'wild' as const;
export const UNO_WILD_DRAW_FOUR_CARD_TYPE = 'wildDrawFour' as const;

export type NumberCardType = 'number';
export type ActionCardType = (typeof UNO_ACTION_CARD_TYPES)[number];
export type WildCardType = typeof UNO_WILD_CARD_TYPE | typeof UNO_WILD_DRAW_FOUR_CARD_TYPE;
export type CardType = NumberCardType | ActionCardType | WildCardType;

export interface BaseCard {
  id: string;
  type: CardType;
  color: GameCardColor;
}

export interface NumberCard extends BaseCard {
  type: NumberCardType;
  color: CardColor;
  value: CardValue;
}

export interface ActionCard extends BaseCard {
  type: ActionCardType;
  color: CardColor;
}

export interface WildCard extends BaseCard {
  type: WildCardType;
  color: WildCardColor;
}

export type GameCard = NumberCard | ActionCard | WildCard;

export type CardColorMap<T> = Record<CardColor, T>;
export type CardTypeMap<T> = Record<CardType, T>;

export interface Player {
  id: string;
  name: string;
  hand: GameCard[];
}

export enum TurnDirection {
  Clockwise = 'clockwise',
  CounterClockwise = 'counterclockwise',
}

export enum WinnerStatus {
  Pending = 'pending',
  Won = 'won',
  Draw = 'draw',
}

export interface WinnerState {
  status: WinnerStatus;
  playerId?: string;
}

export interface UnoGameState {
  id: string;
  players: Player[];
  deck: GameCard[];
  discardPile: GameCard[];
  currentPlayerId: string;
  direction: TurnDirection;
  winner: WinnerState;
  round: number;
}

export interface GameConfiguration {
  playerCount: number;
  startingHandSize: number;
  maxPlayers: number;
  initialDirection: TurnDirection;
}
