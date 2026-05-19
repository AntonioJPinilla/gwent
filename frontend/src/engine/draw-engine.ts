// frontend/src/engine/draw-engine.ts
import type { GameState } from "@gwent/shared";

export function drawCards(
  state: GameState,
  playerIndex: 0 | 1,
  count: number,
): GameState {
  const player = state.players[playerIndex];
  let deck  = { ...player.deck,  cards: [...player.deck.cards] };
  let hand  = { ...player.hand,  cards: [...player.hand.cards] };

  for (let i = 0; i < count; i++) {
    if (deck.cards.length === 0) break;
    const [drawn, ...rest] = deck.cards;
    deck = { cards: rest };
    hand = { cards: [...hand.cards, drawn] };
  }

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...player, deck, hand };

  return { ...state, players: updatedPlayers };
}