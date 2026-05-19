// frontend/src/engine/discard-engine.ts
import type { GameState, UnitCard, } from "@gwent/shared";
import { Row } from "@gwent/shared";
import { placeCardOnRow } from "./combat-engine";

// ── Revivir carta del cementerio (Medic) ──────────────────────
export function reviveFromGraveyard(
  state: GameState,
  playerIndex: 0 | 1,
  cardId: string,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];
  const card = player.graveyard.cards.find(c => c.id === cardId) as UnitCard | undefined;

  // Solo se pueden revivir unidades (no héroes, no especiales, no clima)
  if (!card || card.type !== "UNIT") return state;

  // Quitar del cementerio
  const newGraveyard = { cards: player.graveyard.cards.filter(c => c.id !== cardId) };
  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...player, graveyard: newGraveyard };
  let newState = { ...state, players: updatedPlayers };

  // Colocar en la fila indicada
  newState = placeCardOnRow(newState, card, playerIndex, targetRow);

  return newState;
}

// ── Descartar carta de la mano ────────────────────────────────
export function discardFromHand(
  state: GameState,
  playerIndex: 0 | 1,
  cardId: string,
): GameState {
  const player = state.players[playerIndex];
  const card = player.hand.cards.find(c => c.id === cardId);
  if (!card) return state;

  const newHand      = { cards: player.hand.cards.filter(c => c.id !== cardId) };
  const newGraveyard = { cards: [...player.graveyard.cards, card] };

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...player, hand: newHand, graveyard: newGraveyard };

  return { ...state, players: updatedPlayers };
}

// ── Obtener unidades revivibles del cementerio ────────────────
export function getRevivableCards(state: GameState, playerIndex: 0 | 1): UnitCard[] {
  const graveyard = state.players[playerIndex].graveyard.cards;
  const result: UnitCard[] = [];
  for (const c of graveyard) {
    if (c.type === "UNIT") result.push(c as UnitCard);
  }
  return result;
}