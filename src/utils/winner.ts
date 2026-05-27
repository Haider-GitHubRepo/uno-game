import type { Player, WinnerState } from '@/types/game';
import { WinnerStatus } from '@/types/game';

export function hasEmptyHand(player: Player) {
  return player.hand.length === 0;
}

export function findWinningPlayer(players: readonly Player[]): Player | null {
  return players.find((player) => hasEmptyHand(player)) ?? null;
}

export function getWinnerStateForPlayers(players: readonly Player[]): WinnerState {
  const winner = findWinningPlayer(players);

  if (!winner) {
    return {
      status: WinnerStatus.Pending,
    };
  }

  return {
    status: WinnerStatus.Won,
    playerId: winner.id,
  };
}

export function isGameOver(winner: WinnerState) {
  return winner.status !== WinnerStatus.Pending;
}

export function getWinnerPlayer(players: readonly Player[], winner: WinnerState): Player | null {
  if (!winner.playerId) {
    return null;
  }

  return players.find((player) => player.id === winner.playerId) ?? null;
}
