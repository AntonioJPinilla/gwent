// frontend/src/engine/win-condition-engine.ts
import type { GameState, MatchResult } from "@gwent/shared";
import { Phase } from "@gwent/shared";

export function checkWinCondition(state: GameState): GameState {
  if (state.phase !== Phase.GameOver) return state;
  return state;
}

export function resolveMatchResult(state: GameState): MatchResult {
  const [p0, p1] = state.players;

  const p0alive = p0.lives > 0;
  const p1alive = p1.lives > 0;

  // Ambos eliminados = empate
  if (!p0alive && !p1alive) {
    return {
      winnerId: null,
      loserId:  null,
      isDraw:   true,
      rounds:   state.rounds.length,
    };
  }

  const winnerId = p0alive ? p0.id : p1.id;
  const loserId  = p0alive ? p1.id : p0.id;

  return {
    winnerId,
    loserId,
    isDraw: false,
    rounds: state.rounds.length,
  };
}

export function isGameOver(state: GameState): boolean {
  return state.phase === Phase.GameOver;
}

export function getWinnerId(state: GameState): string | null {
  if (!isGameOver(state)) return null;
  return resolveMatchResult(state).winnerId;
}