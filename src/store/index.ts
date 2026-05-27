import { create } from 'zustand';

import {
  DEFAULT_GAME_CONFIGURATION,
  DEFAULT_PLAYERS,
  INITIAL_WINNER_STATE,
} from '@/constants/game';
import type { GameCard, Player, TurnDirection, WinnerState } from '@/types/game';
import { WinnerStatus } from '@/types/game';
import { createFullUnoDeck, drawCard, drawCards, shuffleDeck } from '@/utils/deck';
import { drawCardAndAdvanceTurn } from '@/utils/draw';
import { playCard as playCardFromHand } from '@/utils/play';
import { getNextPlayerId, getPlayerIndex } from '@/utils/turn';
import { getWinnerStateForPlayers } from '@/utils/winner';

interface GameStoreState {
  players: Player[];
  deck: GameCard[];
  discardPile: GameCard[];
  currentPlayerId: string;
  currentTurn: number;
  direction: TurnDirection;
  winner: WinnerState;
  gameStarted: boolean;
  round: number;

  startGame: () => void;
  resetGame: () => void;
  setCurrentPlayer: (playerId: string) => void;
  setWinner: (winner: WinnerState) => void;
  addDiscardCard: (card: GameCard) => void;
  setDiscardPile: (discardPile: GameCard[]) => void;
  drawCardForCurrentPlayer: () => void;
  playCard: (cardId: string) => void;
}

const buildInitialPlayers = (): Player[] =>
  DEFAULT_PLAYERS.map((player) => ({
    ...player,
    hand: [],
  }));

const buildInitialState = (): Omit<
  GameStoreState,
  keyof Pick<
    GameStoreState,
    | 'startGame'
    | 'resetGame'
    | 'setCurrentPlayer'
    | 'setWinner'
    | 'addDiscardCard'
    | 'setDiscardPile'
    | 'drawCardForCurrentPlayer'
    | 'playCard'
  >
> => {
  const players = buildInitialPlayers();

  return {
    players,
    deck: [],
    discardPile: [],
    currentPlayerId: players[0]?.id ?? '',
    currentTurn: 0,
    direction: DEFAULT_GAME_CONFIGURATION.initialDirection,
    winner: INITIAL_WINNER_STATE,
    gameStarted: false,
    round: 1,
  };
};

export const useGameStore = create<GameStoreState>((set, get) => ({
  ...buildInitialState(),

  startGame: () => {
    const players = buildInitialPlayers();
    let deck = shuffleDeck(createFullUnoDeck());

    const dealtPlayers = players.map((player) => {
      const { drawn, deck: nextDeck } = drawCards(
        deck,
        DEFAULT_GAME_CONFIGURATION.startingHandSize
      );
      deck = nextDeck;
      return {
        ...player,
        hand: drawn,
      };
    });

    const { card: openingCard, deck: remainingDeck } = drawCard(deck);

    set({
      players: dealtPlayers,
      deck: remainingDeck,
      discardPile: openingCard ? [openingCard] : [],
      currentPlayerId: dealtPlayers[0]?.id ?? '',
      currentTurn: 0,
      direction: DEFAULT_GAME_CONFIGURATION.initialDirection,
      winner: INITIAL_WINNER_STATE,
      gameStarted: true,
      round: 1,
    });
  },

  resetGame: () => {
    set(buildInitialState());
  },

  setCurrentPlayer: (playerId: string) => {
    const players = get().players;
    const currentTurn = players.findIndex((player) => player.id === playerId);

    if (currentTurn === -1) {
      return;
    }

    set({
      currentPlayerId: playerId,
      currentTurn,
    });
  },

  setWinner: (winner: WinnerState) => {
    set({
      winner,
      gameStarted: winner.status === WinnerStatus.Pending,
    });
  },

  addDiscardCard: (card: GameCard) => {
    set((state) => ({
      discardPile: [card, ...state.discardPile],
    }));
  },

  setDiscardPile: (discardPile: GameCard[]) => {
    set({ discardPile });
  },

  drawCardForCurrentPlayer: () => {
    const { players, deck, nextPlayerId, nextTurnIndex } = drawCardAndAdvanceTurn(
      get().players,
      get().deck,
      get().currentPlayerId,
      get().direction
    );

    set({
      players,
      deck,
      currentPlayerId: nextPlayerId ?? get().currentPlayerId,
      currentTurn: nextTurnIndex,
    });
  },

  playCard: (cardId: string) => {
    const state = get();
    if (!state.gameStarted || state.winner.status !== WinnerStatus.Pending) {
      return;
    }

    const currentPlayer = state.players.find((player) => player.id === state.currentPlayerId);
    if (!currentPlayer) {
      return;
    }

    const result = playCardFromHand(currentPlayer.hand, state.discardPile, cardId);
    if (!result.valid || !result.updatedHand || !result.updatedDiscardPile) {
      return;
    }

    const players = state.players.map((player) =>
      player.id === currentPlayer.id ? { ...player, hand: result.updatedHand! } : player
    );
    const nextPlayerId = getNextPlayerId(players, state.currentPlayerId, state.direction);
    const nextTurnIndex = getPlayerIndex(players, nextPlayerId ?? state.currentPlayerId);
    const winner = getWinnerStateForPlayers(players);

    set({
      players,
      discardPile: result.updatedDiscardPile,
      currentPlayerId: nextPlayerId ?? state.currentPlayerId,
      currentTurn: nextTurnIndex,
      winner,
      gameStarted: winner.status === WinnerStatus.Pending,
    });
  },
}));

export const selectPlayers = (state: GameStoreState) => state.players;
export const selectCurrentPlayerId = (state: GameStoreState) => state.currentPlayerId;
export const selectCurrentTurn = (state: GameStoreState) => state.currentTurn;
export const selectDeck = (state: GameStoreState) => state.deck;
export const selectDiscardPile = (state: GameStoreState) => state.discardPile;
export const selectGameStarted = (state: GameStoreState) => state.gameStarted;
export const selectWinner = (state: GameStoreState) => state.winner;
export const selectWinnerPlayer = (state: GameStoreState) =>
  state.players.find((player) => player.id === state.winner.playerId) ?? null;
export const selectIsGameOver = (state: GameStoreState) =>
  state.winner.status !== WinnerStatus.Pending;
export const selectCurrentPlayer = (state: GameStoreState) =>
  state.players.find((player) => player.id === state.currentPlayerId) ?? null;
