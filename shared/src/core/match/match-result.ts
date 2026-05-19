// shared/src/core/match/match-result.ts
export type MatchOutcome = "WIN" | "LOSS" | "DRAW";

export interface MatchResult {
  winnerId:  string | null;   // null = draw
  loserId:   string | null;
  isDraw:    boolean;
  rounds:    number;          // cuántas rondas se jugaron
}