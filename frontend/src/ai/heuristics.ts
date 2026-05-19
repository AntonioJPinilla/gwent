// frontend/src/ai/heuristics.ts
import type { GameState, UnitCard } from "@gwent/shared";
import { Row } from "@gwent/shared";
import { getPlayerScore } from "../engine/score-engine";
import { evaluateState } from "./evaluation";

export interface AiAction {
  type:         "UNIT" | "HERO" | "SPECIAL" | "WEATHER" | "LEADER" | "PASS";
  cardId?:      string;
  targetRow?:   Row;
  targetCardId?: string;
  score:        number;
}

// ── Elige la mejor fila para una carta agile ──────────────────
function bestRowForCard(card: UnitCard, state: GameState, playerIndex: 0 | 1): Row {
  if (card.rows.length === 1) return card.rows[0];

  // Elige la fila donde ya hay más cartas propias (para Tight Bond / Horn)
  const board = state.players[playerIndex].board;
  const counts: Record<string, number> = {
    [Row.CloseCombat]:  board.closeCombat.cards.length,
    [Row.RangedCombat]: board.rangedCombat.cards.length,
    [Row.SiegeCombat]:  board.siegeCombat.cards.length,
  };

  return card.rows.reduce((best, row) =>
    (counts[row] ?? 0) > (counts[best] ?? 0) ? row : best
  , card.rows[0]);
}

// ── Valorar si conviene pasar ─────────────────────────────────
function shouldPass(state: GameState, playerIndex: 0 | 1): boolean {
  const ai    = state.players[playerIndex];
  const rival = state.players[1 - playerIndex as 0 | 1];
  const weather = ai.board.weather.effects;

  const aiScore    = getPlayerScore(ai.board,    weather);
  const rivalScore = getPlayerScore(rival.board, weather);

  // Si vamos ganando por mucho y el rival no ha pasado, podemos pasar
  if (aiScore - rivalScore > 25 && !rival.passed) return true;

  // Si el rival ha pasado y vamos ganando, pasar para conservar cartas
  if (rival.passed && aiScore > rivalScore) return true;

  // Si tenemos pocas cartas, pasar para no quedarnos sin recursos
  if (ai.hand.cards.length <= 2 && aiScore > rivalScore) return true;

  return false;
}

// ── Generar todas las acciones posibles ──────────────────────
export function generateActions(
  state: GameState,
  playerIndex: 0 | 1,
): AiAction[] {
  const actions: AiAction[] = [];
  const hand = state.players[playerIndex].hand.cards;

  for (const card of hand) {
    if (card.type === "UNIT") {
      const unit = card as UnitCard;
      const row = bestRowForCard(unit, state, playerIndex);
      actions.push({ type: "UNIT", cardId: card.id, targetRow: row, score: 0 });
    } else if (card.type === "HERO") {
      const heroRows = (card as { rows: Row[] }).rows;
    const row = heroRows[0] ?? Row.CloseCombat;
  actions.push({ type: "HERO", cardId: card.id, targetRow: row, score: 0 });
    } else if (card.type === "WEATHER") {
      actions.push({ type: "WEATHER", cardId: card.id, score: 0 });
    } else if (card.type === "SPECIAL") {
      const targetRow = Row.CloseCombat; // simplificado: siempre CC para especiales
      actions.push({ type: "SPECIAL", cardId: card.id, targetRow, score: 0 });
    }
  }

  // Acción de pasar siempre disponible
  actions.push({ type: "PASS", score: 0 });

  return actions;
}

// ── Elegir la mejor acción ────────────────────────────────────
export function chooseBestAction(
  state: GameState,
  playerIndex: 0 | 1,
): AiAction {
  // Primero comprobar si conviene pasar
  if (shouldPass(state, playerIndex)) {
    return { type: "PASS", score: 0 };
  }

  const actions = generateActions(state, playerIndex);
  let best: AiAction = { type: "PASS", score: -Infinity };

  for (const action of actions) {
    if (action.type === "PASS") continue;
    const scored = { ...action, score: evaluateState(state, playerIndex) };
    if (scored.score > best.score) best = scored;
  }

  // Si ninguna acción mejora el estado, pasar
  if (best.score === -Infinity) return { type: "PASS", score: 0 };

  return best;
}

// ── Exportar helper de fila ────────────────────────────────────
export { bestRowForCard };