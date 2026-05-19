// shared/src/core/board/score-state.ts
export interface ScoreState {
  closeCombat: number;
  rangedCombat: number;
  siegeCombat: number;
  total: number;
}

export function createScoreState(): ScoreState {
  return { closeCombat: 0, rangedCombat: 0, siegeCombat: 0, total: 0 };
}