// shared/src/core/match/round-state.ts
export interface RoundState {
  roundNumber:  number;   // 1, 2 o 3
  winnerId:     string | null;
  isDraw:       boolean;
}

export function createRoundState(roundNumber: number): RoundState {
  return { roundNumber, winnerId: null, isDraw: false };
}