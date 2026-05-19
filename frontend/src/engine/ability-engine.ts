// frontend/src/engine/ability-engine.ts
import type { GameState, UnitCard, RowCard, BoardRow } from "@gwent/shared";
import { UnitAbility, Row } from "@gwent/shared";

// ── Tight Bond ────────────────────────────────────────────────
// Duplica la fuerza de todas las cartas con el mismo nombre en la fila
function applyTightBond(row: BoardRow, playedCard: UnitCard): BoardRow {
  const sameNameCount = row.cards.filter(
    (c: RowCard) => c.name === playedCard.name
  ).length;

  if (sameNameCount < 2) return row;

  const updatedCards = row.cards.map((c: RowCard) => {
    if (c.name !== playedCard.name || c.type === "HERO") return c;
    const unit = c as UnitCard;
    return { ...unit, power: unit.power * sameNameCount };
  });

  return { ...row, cards: updatedCards };
}

// ── Morale Boost ──────────────────────────────────────────────
// +1 a todas las cartas de la fila excepto a sí misma
function applyMoraleBoost(row: BoardRow, playedCard: UnitCard): BoardRow {
  const updatedCards = row.cards.map((c: RowCard) => {
    if (c.type === "HERO" || c.id === playedCard.id) return c;
    const unit = c as UnitCard;
    return { ...unit, power: unit.power + 1 };
  });
  return { ...row, cards: updatedCards };
}

// ── Commander's Horn (unidad) ─────────────────────────────────
// Activa el horn en la fila donde se jugó
function applyCommandersHorn(row: BoardRow): BoardRow {
  return { ...row, horn: true };
}

// ── Entrada pública ───────────────────────────────────────────
export function applyUnitAbilities(
  state: GameState,
  playedCard: UnitCard,
  playerIndex: 0 | 1,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];
  const board  = player.board;

  const rowKey =
    targetRow === Row.CloseCombat  ? "closeCombat"  :
    targetRow === Row.RangedCombat ? "rangedCombat" :
    "siegeCombat";

  let row = board[rowKey];

  for (const ability of playedCard.abilities) {
    if (ability === UnitAbility.TightBond)      row = applyTightBond(row, playedCard);
    if (ability === UnitAbility.MoraleBoost)    row = applyMoraleBoost(row, playedCard);
    if (ability === UnitAbility.CommandersHorn) row = applyCommandersHorn(row);
  }

  const updatedBoard = { ...board, [rowKey]: row };
  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...player, board: updatedBoard };

  return { ...state, players: updatedPlayers };
}