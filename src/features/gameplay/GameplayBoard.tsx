import { useMemo } from 'react';

import { Button, Card, Container, Typography, UNOCard } from '@/components/ui';
import type { UNOCardProps } from '@/components/ui/UNOCard';
import {
  selectCurrentPlayerId,
  selectDeck,
  selectDiscardPile,
  selectGameStarted,
  selectIsGameOver,
  selectPlayers,
  selectWinner,
  selectWinnerPlayer,
  useGameStore,
} from '@/store';
import type { GameCard } from '@/types/game';
import { canPlayCard, getTopDiscard } from '@/utils/play';

function mapGameCardToProps(card: GameCard): UNOCardProps {
  if (card.type === 'number') {
    return {
      variant: 'number',
      color: card.color,
      number: card.value,
    };
  }

  if (card.type === 'wild') {
    return {
      variant: 'wild',
      color: 'black',
    };
  }

  if (card.type === 'wildDrawFour') {
    return {
      variant: 'wildDrawFour',
      color: 'black',
    };
  }

  return {
    variant: card.type,
    color: card.color as 'red' | 'yellow' | 'blue' | 'green',
  };
}

export default function GameplayBoard() {
  const players = useGameStore(selectPlayers);
  const currentPlayerId = useGameStore(selectCurrentPlayerId);
  const deck = useGameStore(selectDeck);
  const discardPile = useGameStore(selectDiscardPile);
  const gameStarted = useGameStore(selectGameStarted);
  const winner = useGameStore(selectWinner);
  const winnerPlayer = useGameStore(selectWinnerPlayer);
  const isGameOver = useGameStore(selectIsGameOver);
  const startGame = useGameStore((state) => state.startGame);
  const drawCard = useGameStore((state) => state.drawCardForCurrentPlayer);
  const playCard = useGameStore((state) => state.playCard);

  const currentPlayer = useMemo(
    () => players.find((player) => player.id === currentPlayerId) ?? players[0] ?? null,
    [players, currentPlayerId]
  );

  const topDiscard = getTopDiscard(discardPile);
  const currentPlayerLabel = currentPlayer?.name ?? 'No active player';
  const isActive = gameStarted && !isGameOver;

  return (
    <Container className="min-h-screen py-10">
      <div className="space-y-8">
        <section className="space-y-4">
          <div className="flex flex-col gap-4 rounded-[32px] border border-slate-700 bg-slate-950/80 p-6 shadow-soft md:flex-row md:items-center md:justify-between">
            <div>
              <Typography variant="h1" className="text-white">
                UNO Playground
              </Typography>
              <Typography variant="body" className="max-w-2xl text-slate-400">
                A local UNO table with clickable cards, draw pile interaction, turn progression, and
                winner detection.
              </Typography>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={startGame} className="min-w-[160px]">
                {gameStarted ? 'Restart Game' : 'Start Game'}
              </Button>
              <Button
                variant="secondary"
                onClick={drawCard}
                disabled={!isActive}
                className="min-w-[140px]"
              >
                Draw Card
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="space-y-4 border-slate-700/60 bg-slate-950/90">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="h3" className="text-white">
                    {currentPlayerLabel}
                  </Typography>
                  <Typography variant="body" className="text-slate-400">
                    {isGameOver
                      ? 'Game over - enjoy the final result.'
                      : `It is ${currentPlayerLabel}'s turn.`}
                  </Typography>
                </div>
                <div className="rounded-3xl border border-slate-700 bg-slate-900 px-4 py-2 text-right text-slate-300">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Deck</p>
                  <p className="mt-1 text-3xl font-semibold text-white">{deck.length}</p>
                </div>
              </div>

              {winner.status === 'won' && winnerPlayer ? (
                <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-100">
                  <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Winner</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {winnerPlayer.name} has won the game!
                  </p>
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                {players.map((player) => (
                  <div
                    key={player.id}
                    className={`rounded-3xl border p-4 transition duration-200 ease-out ${
                      player.id === currentPlayerId
                        ? 'border-brand bg-slate-900/95 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]'
                        : 'border-slate-800 bg-slate-950/80 hover:border-slate-600 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                        {player.name}
                      </p>
                      {player.id === currentPlayerId ? (
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300">
                          Active
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-2xl font-semibold text-white">
                      {player.hand.length} cards
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {player.id === currentPlayerId ? 'Active player' : 'Waiting'}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-6 border-slate-700/60 bg-slate-950/90">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4 text-center">
                  <Typography variant="label" className="text-slate-400">
                    Draw Pile
                  </Typography>
                  <p className="mt-3 text-4xl font-semibold text-white">{deck.length}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4 text-center">
                  <Typography variant="label" className="text-slate-400">
                    Discard Pile
                  </Typography>
                  <div className="mt-4 flex justify-center">
                    {topDiscard ? (
                      <UNOCard {...mapGameCardToProps(topDiscard)} className="max-w-[180px]" />
                    ) : (
                      <div className="flex h-[240px] w-[180px] items-center justify-center rounded-[28px] border border-dashed border-slate-700 bg-slate-900 text-slate-500">
                        Empty
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
                <Typography variant="label" className="text-slate-400">
                  Current Table State
                </Typography>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Click cards from your hand to play them when they match the top discard by color,
                  number, or action.
                </p>
              </div>
            </Card>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Typography variant="h2" className="text-white">
              {gameStarted ? `${currentPlayerLabel}'s Hand` : 'Ready to deal cards'}
            </Typography>
            <Typography variant="body" className="text-slate-400">
              {gameStarted
                ? 'Tap a playable card to advance the turn.'
                : 'Start the game to reveal your hand.'}
            </Typography>
          </div>

          <Card>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {gameStarted && currentPlayer ? (
                currentPlayer.hand.map((card) => {
                  const cardProps = mapGameCardToProps(card);
                  const playable = Boolean(topDiscard && canPlayCard(card, topDiscard));

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => playCard(card.id)}
                      disabled={!isActive || !playable}
                      className={`group rounded-[28px] transition duration-200 ease-out ${
                        playable
                          ? 'outline-2 outline outline-brand/60 hover:outline-offset-2 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(56,189,248,0.8)]'
                          : 'cursor-not-allowed opacity-40'
                      }`}
                    >
                      <UNOCard {...cardProps} className="max-w-[220px]" />
                    </button>
                  );
                })
              ) : (
                <div className="grid min-h-[220px] place-items-center rounded-3xl border border-dashed border-slate-700 bg-slate-900/80 p-10 text-center text-slate-500">
                  <p>
                    {gameStarted ? 'No current player found.' : 'Start the game to show your hand.'}
                  </p>
                </div>
              )}
            </div>
          </Card>
        </section>
      </div>
    </Container>
  );
}
