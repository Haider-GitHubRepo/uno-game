import type { CardValue, GameCard, GameConfiguration, Player } from '@/types/game';
import { TurnDirection, WinnerStatus } from '@/types/game';

export const MAX_PLAYERS = 4;
export const DEFAULT_STARTING_HAND_SIZE = 7;
export const DEFAULT_PLAYER_COUNT = 2;

export const DEFAULT_PLAYER_NAMES = ['Player 1', 'Player 2', 'Player 3', 'Player 4'] as const;

export const DEFAULT_GAME_CONFIGURATION: GameConfiguration = {
  playerCount: DEFAULT_PLAYER_COUNT,
  startingHandSize: DEFAULT_STARTING_HAND_SIZE,
  maxPlayers: MAX_PLAYERS,
  initialDirection: TurnDirection.Clockwise,
};

export const DEFAULT_PLAYERS: Player[] = DEFAULT_PLAYER_NAMES.slice(0, DEFAULT_PLAYER_COUNT).map(
  (name, index) => ({
    id: `player-${index + 1}`,
    name,
    hand: [] as GameCard[],
  })
);

export const UNO_NUMBER_CARD_VALUES: readonly CardValue[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const UNO_ACTION_CARD_TYPES = ['reverse', 'skip', 'drawTwo'] as const;
export const UNO_WILD_CARD_TYPE = 'wild' as const;

export const INITIAL_WINNER_STATE = {
  status: WinnerStatus.Pending,
};
