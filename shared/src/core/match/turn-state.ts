// shared/src/core/match/turn-state.ts
export interface TurnState {
  activePlayerId: string;
  turnNumber:     number;
}

export function createTurnState(firstPlayerId: string): TurnState {
  return { activePlayerId: firstPlayerId, turnNumber: 1 };
}