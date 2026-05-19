// frontend/src/ui/store/game-store.ts
import { create } from "zustand";
import type { GameState, Card } from "@gwent/shared";
import { Row, Faction } from "@gwent/shared";
import type { LeaderCard } from "@gwent/shared";
import {
  createGame, applyAction, getActivePlayerIndex,
  isGameOver, resolveMatchResult,
} from "../../engine/game-engine";
import { createAiPlayer, type AiPlayer } from "../../ai/ai-player";

interface GameStore {
  state:       GameState | null;
  isOver:      boolean;
  winnerId:    string | null;
  aiPlayer:    AiPlayer | null;
  aiIndex:     0 | 1 | null;

  startGame: (
    p1Id: string, p1Name: string, p1Faction: Faction, p1Leader: LeaderCard, p1Deck: Card[],
    p2Id: string, p2Name: string, p2Faction: Faction, p2Leader: LeaderCard, p2Deck: Card[],
    aiPlayerIndex?: 0 | 1,
  ) => void;

  playUnit:    (cardId: string, targetRow: Row) => void;
  playSpecial: (cardId: string, targetRow: Row, targetCardId?: string) => void;
  playWeather: (cardId: string) => void;
  useLeader:   () => void;
  pass:        () => void;
  resetGame:   () => void;
  triggerAi:   () => Promise<void>;
}

export const useGameStore = create<GameStore>((set, get) => ({
  state:    null,
  isOver:   false,
  winnerId: null,
  aiPlayer: null,
  aiIndex:  null,

  startGame: (p1Id, p1Name, p1Faction, p1Leader, p1Deck, p2Id, p2Name, p2Faction, p2Leader, p2Deck, aiPlayerIndex) => {
    const state = createGame(
      p1Id, p1Name, p1Faction, p1Leader, p1Deck,
      p2Id, p2Name, p2Faction, p2Leader, p2Deck,
    );
    const aiPlayer = aiPlayerIndex !== undefined ? createAiPlayer(aiPlayerIndex, 800) : null;
    set({ state, isOver: false, winnerId: null, aiPlayer, aiIndex: aiPlayerIndex ?? null });
  },

  triggerAi: async () => {
    const { state, aiPlayer, aiIndex } = get();
    if (!state || !aiPlayer || aiIndex === null) return;
    if (isGameOver(state)) return;
    if (state.turn.activePlayerId !== state.players[aiIndex].id) return;

    await aiPlayer.takeTurn(state, (newState) => {
      set({
        state: newState,
        isOver: isGameOver(newState),
        winnerId: isGameOver(newState) ? resolveMatchResult(newState).winnerId : null,
      });
    });
  },

  playUnit: (cardId, targetRow) => {
    const { state } = get();
    if (!state) return;
    const playerIndex = getActivePlayerIndex(state);
    const next = applyAction(state, { type: "UNIT", cardId, playerIndex, targetRow });
    set({ state: next, isOver: isGameOver(next), winnerId: isGameOver(next) ? resolveMatchResult(next).winnerId : null });
  },

  playSpecial: (cardId, targetRow, targetCardId) => {
    const { state } = get();
    if (!state) return;
    const playerIndex = getActivePlayerIndex(state);
    const next = applyAction(state, { type: "SPECIAL", cardId, playerIndex, targetRow, targetCardId });
    set({ state: next, isOver: isGameOver(next), winnerId: isGameOver(next) ? resolveMatchResult(next).winnerId : null });
  },

  playWeather: (cardId) => {
    const { state } = get();
    if (!state) return;
    const playerIndex = getActivePlayerIndex(state);
    const next = applyAction(state, { type: "WEATHER", cardId, playerIndex });
    set({ state: next, isOver: isGameOver(next), winnerId: isGameOver(next) ? resolveMatchResult(next).winnerId : null });
  },

  useLeader: () => {
    const { state } = get();
    if (!state) return;
    const playerIndex = getActivePlayerIndex(state);
    const next = applyAction(state, { type: "LEADER", playerIndex });
    set({ state: next, isOver: isGameOver(next), winnerId: isGameOver(next) ? resolveMatchResult(next).winnerId : null });
  },

  pass: () => {
    const { state } = get();
    if (!state) return;
    const playerIndex = getActivePlayerIndex(state);
    const next = applyAction(state, { type: "PASS", playerIndex });
    set({ state: next, isOver: isGameOver(next), winnerId: isGameOver(next) ? resolveMatchResult(next).winnerId : null });
  },

  resetGame: () => set({ state: null, isOver: false, winnerId: null, aiPlayer: null, aiIndex: null }),
}));