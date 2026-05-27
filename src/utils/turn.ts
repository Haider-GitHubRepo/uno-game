import type { Player, TurnDirection } from '@/types/game';
import { TurnDirection as TurnDirectionEnum } from '@/types/game';

export function getPlayerIndex(players: Player[], playerId: string) {
  return players.findIndex((player) => player.id === playerId);
}

export function getCurrentPlayer(players: Player[], playerId: string) {
  return players.find((player) => player.id === playerId) ?? null;
}

export function reverseDirection(direction: TurnDirection): TurnDirection {
  return direction === TurnDirectionEnum.Clockwise
    ? TurnDirectionEnum.CounterClockwise
    : TurnDirectionEnum.Clockwise;
}

export function getTurnDelta(direction: TurnDirection): 1 | -1 {
  return direction === TurnDirectionEnum.Clockwise ? 1 : -1;
}

export function getNextPlayerIndex(
  players: Player[],
  currentIndex: number,
  direction: TurnDirection,
  steps = 1
) {
  if (players.length === 0) {
    return -1;
  }

  const delta = getTurnDelta(direction);
  const normalizedSteps = Math.max(1, Math.floor(steps));
  const rawIndex = currentIndex + delta * normalizedSteps;
  const wrappedIndex = ((rawIndex % players.length) + players.length) % players.length;

  return wrappedIndex;
}

export function getNextPlayerId(
  players: Player[],
  currentPlayerId: string,
  direction: TurnDirection,
  steps = 1
) {
  const currentIndex = getPlayerIndex(players, currentPlayerId);
  if (currentIndex === -1 || players.length === 0) {
    return null;
  }

  const nextIndex = getNextPlayerIndex(players, currentIndex, direction, steps);
  return players[nextIndex]?.id ?? null;
}

export interface TurnProgression {
  nextPlayerId: string | null;
  nextTurnIndex: number;
  direction: TurnDirection;
}

interface AdvanceTurnOptions {
  skipCount?: number;
  reverse?: boolean;
}

export function advanceTurn(
  players: Player[],
  currentPlayerId: string,
  direction: TurnDirection,
  options: AdvanceTurnOptions = {}
): TurnProgression {
  if (players.length === 0) {
    return {
      nextPlayerId: null,
      nextTurnIndex: -1,
      direction,
    };
  }

  const currentIndex = getPlayerIndex(players, currentPlayerId);
  if (currentIndex === -1) {
    return {
      nextPlayerId: players[0].id,
      nextTurnIndex: 0,
      direction,
    };
  }

  const nextDirection = options.reverse ? reverseDirection(direction) : direction;
  const skipSteps = options.skipCount ?? 0;
  const steps = 1 + Math.max(0, Math.floor(skipSteps));
  const nextTurnIndex = getNextPlayerIndex(players, currentIndex, nextDirection, steps);

  return {
    nextPlayerId: players[nextTurnIndex]?.id ?? null,
    nextTurnIndex,
    direction: nextDirection,
  };
}

export function advanceTurnWithSkip(
  players: Player[],
  currentPlayerId: string,
  direction: TurnDirection
) {
  return advanceTurn(players, currentPlayerId, direction, { skipCount: 1 });
}

export function advanceTurnWithReverse(
  players: Player[],
  currentPlayerId: string,
  direction: TurnDirection
) {
  return advanceTurn(players, currentPlayerId, direction, { reverse: true });
}
