import type { GameCard, Player, TurnDirection } from '@/types/game';

import { drawCard as drawFromDeck } from './deck';
import { getNextPlayerId, getPlayerIndex } from './turn';

export interface DrawActionResult {
  card: GameCard | null;
  deck: GameCard[];
  players: Player[];
  nextPlayerId: string | null;
  nextTurnIndex: number;
}

export function drawSingleCard(deck: readonly GameCard[]) {
  return drawFromDeck(deck);
}

export function addCardToPlayerHand(players: Player[], playerId: string, card: GameCard) {
  return players.map((player) =>
    player.id === playerId ? { ...player, hand: [...player.hand, card] } : player
  );
}

export function drawCardForPlayer(
  players: Player[],
  deck: readonly GameCard[],
  playerId: string
): { card: GameCard | null; deck: GameCard[]; players: Player[] } {
  const { card, deck: nextDeck } = drawSingleCard(deck);

  if (!card) {
    return {
      card: null,
      deck: nextDeck,
      players: [...players],
    };
  }

  return {
    card,
    deck: nextDeck,
    players: addCardToPlayerHand(players, playerId, card),
  };
}

export function drawCardAndAdvanceTurn(
  players: Player[],
  deck: readonly GameCard[],
  currentPlayerId: string,
  direction: TurnDirection
): DrawActionResult {
  const {
    card,
    deck: nextDeck,
    players: nextPlayers,
  } = drawCardForPlayer(players, deck, currentPlayerId);

  const currentIndex = getPlayerIndex(players, currentPlayerId);
  const nextPlayerId = getNextPlayerId(players, currentPlayerId, direction);
  const nextTurnIndex = nextPlayerId ? getPlayerIndex(players, nextPlayerId) : currentIndex;

  return {
    card,
    deck: nextDeck,
    players: nextPlayers,
    nextPlayerId,
    nextTurnIndex,
  };
}

export function isDeckEmpty(deck: readonly GameCard[]) {
  return deck.length === 0;
}
