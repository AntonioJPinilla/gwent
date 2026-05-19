// frontend/src/ai/ai-player.ts
import type { GameState } from "@gwent/shared";
import { applyAction }     from "../engine/game-engine";
import { chooseBestAction } from "./heuristics";

export interface AiPlayerConfig {
  playerIndex: 0 | 1;
  delayMs:     number;  // retardo visual antes de jugar
}

export class AiPlayer {
  private readonly playerIndex: 0 | 1;
  private readonly delayMs:     number;
  private active = false;

  constructor(config: AiPlayerConfig) {
    this.playerIndex = config.playerIndex;
    this.delayMs     = config.delayMs;
  }

  // ── Ejecuta un turno de la IA y devuelve el nuevo estado ───
  async takeTurn(
  state: GameState,
  onStateChange: (newState: GameState) => void,
): Promise<GameState> {
  if (this.active) return state;
  this.active = true;

  await this.delay();

  const action = chooseBestAction(state, this.playerIndex);
  const pi = this.playerIndex;

  let newState: GameState;

  if (action.type === "PASS") {
    newState = applyAction(state, { type: "PASS", playerIndex: pi });
  } else if (action.type === "UNIT") {
    newState = applyAction(state, { type: "UNIT", playerIndex: pi, cardId: action.cardId!, targetRow: action.targetRow! });
  } else if (action.type === "HERO") {
    newState = applyAction(state, { type: "HERO", playerIndex: pi, cardId: action.cardId!, targetRow: action.targetRow! });
  } else if (action.type === "WEATHER") {
    newState = applyAction(state, { type: "WEATHER", playerIndex: pi, cardId: action.cardId! });
  } else if (action.type === "SPECIAL") {
    newState = applyAction(state, { type: "SPECIAL", playerIndex: pi, cardId: action.cardId!, targetRow: action.targetRow!, targetCardId: action.targetCardId });
  } else if (action.type === "LEADER") {
    newState = applyAction(state, { type: "LEADER", playerIndex: pi });
  } else {
    newState = state;
  }

  onStateChange(newState);
  this.active = false;

  return newState;
}

  // ── Loop automático: la IA juega mientras sea su turno ────
  async autoPlay(
    getState:      () => GameState,
    onStateChange: (newState: GameState) => void,
    isMyTurn:      (state: GameState) => boolean,
  ): Promise<void> {
    while (true) {
      const state = getState();
      if (!isMyTurn(state)) break;

      const newState = await this.takeTurn(state, onStateChange);

      // Si el jugador pasó o la partida terminó, salir del loop
      if (newState.players[this.playerIndex].passed) break;
      if (newState.phase === "GAME_OVER") break;
    }
  }

  private delay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, this.delayMs));
  }
}

// ── Factory ───────────────────────────────────────────────────
export function createAiPlayer(playerIndex: 0 | 1, delayMs = 800): AiPlayer {
  return new AiPlayer({ playerIndex, delayMs });
}