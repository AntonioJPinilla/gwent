// frontend/src/ai/evaluation.ts
import type { GameState, PlayerState } from "@gwent/shared";
import { getPlayerScore } from "../engine/score-engine";

export function evaluateState(state: GameState, aiPlayerIndex: 0 | 1): number {
  const ai      = state.players[aiPlayerIndex];
  const rival   = state.players[1 - aiPlayerIndex as 0 | 1];
  const weather = ai.board.weather.effects;

  const aiScore    = getPlayerScore(ai.board,    weather);
  const rivalScore = getPlayerScore(rival.board, weather);

  // Ventaja en puntuación actual
  const scoreDiff = aiScore - rivalScore;

  // Ventaja en vidas
  const livesDiff = (ai.lives - rival.lives) * 50;

  // Penalizar tener pocas cartas en mano
  const handBonus = ai.hand.cards.length * 2;

  // Bonus si el rival ha pasado y nosotros no
  const passBonus = rival.passed && !ai.passed ? 20 : 0;

  return scoreDiff + livesDiff + handBonus + passBonus;
}

export function evaluateHand(player: PlayerState): number {
  return player.hand.cards.reduce((acc, c) => {
    if (c.type === "UNIT" || c.type === "HERO") return acc + c.power;
    return acc + 3; // valor estimado para especiales y clima
  }, 0);
}