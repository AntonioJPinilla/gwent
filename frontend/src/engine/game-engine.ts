// frontend/src/engine/game-engine.ts
import type { GameState, Card, LeaderCard } from "@gwent/shared";
import { Phase, Row, Faction } from "@gwent/shared";
import { createGameState }       from "@gwent/shared";
import { playUnitCard, playSpecialCard, playWeatherCard, passRound } from "./turn-engine";
import { applyLeaderAbility }    from "./effect-engine";
import { endRound }              from "./round-engine";
import { drawCards }             from "./draw-engine";
import { isGameOver, resolveMatchResult } from "./win-condition-engine";
import { generateId }            from "@gwent/shared";

// ── Crear partida nueva ───────────────────────────────────────
export function createGame(
  p1Id: string, p1Name: string, p1Faction: Faction, p1Leader: LeaderCard, p1Deck: Card[],
  p2Id: string, p2Name: string, p2Faction: Faction, p2Leader: LeaderCard, p2Deck: Card[],
): GameState {
  const gameId = generateId("game");
  const firstPlayerId = Math.random() < 0.5 ? p1Id : p2Id;

  let state = createGameState(
    gameId,
    { id: p1Id, name: p1Name, faction: p1Faction, leader: p1Leader, deck: p1Deck },
    { id: p2Id, name: p2Name, faction: p2Faction, leader: p2Leader, deck: p2Deck },
    firstPlayerId,
  );

  // Mulligan: cada jugador roba 10 cartas al inicio
  state = drawCards(state, 0, 10);
  state = drawCards(state, 1, 10);

  return { ...state, phase: Phase.Playing };
}

// ── Jugar una carta ───────────────────────────────────────────
export type PlayCardAction =
  | { type: "UNIT";    cardId: string; playerIndex: 0 | 1; targetRow: Row }
  | { type: "HERO";    cardId: string; playerIndex: 0 | 1; targetRow: Row }
  | { type: "SPECIAL"; cardId: string; playerIndex: 0 | 1; targetRow: Row; targetCardId?: string }
  | { type: "WEATHER"; cardId: string; playerIndex: 0 | 1 }
  | { type: "LEADER";  playerIndex: 0 | 1 }
  | { type: "PASS";    playerIndex: 0 | 1 };

export function applyAction(state: GameState, action: PlayCardAction): GameState {
  if (isGameOver(state)) return state;

  switch (action.type) {
    case "UNIT":
    case "HERO":
      return playUnitCard(state, action.playerIndex, action.cardId, action.targetRow);

    case "SPECIAL":
      return playSpecialCard(state, action.playerIndex, action.cardId, action.targetRow, action.targetCardId);

    case "WEATHER":
      return playWeatherCard(state, action.playerIndex, action.cardId);

    case "LEADER": {
      const leader = state.players[action.playerIndex].leader;
      return applyLeaderAbility(state, leader, action.playerIndex);
    }

    case "PASS": {
      const afterPass = passRound(state, action.playerIndex);
      if (afterPass.phase === Phase.RoundEnd) {
        return endRound(afterPass);
      }
      return afterPass;
    }

    default:
      return state;
  }
}

// ── Getters de conveniencia ───────────────────────────────────
export function getActivePlayer(state: GameState) {
  return state.players.find(p => p.id === state.turn.activePlayerId)!;
}

export function getActivePlayerIndex(state: GameState): 0 | 1 {
  return state.players[0].id === state.turn.activePlayerId ? 0 : 1;
}

export { isGameOver, resolveMatchResult };