// frontend/src/engine/round-engine.ts
import type { GameState, PlayerState } from "@gwent/shared";
import { Phase } from "@gwent/shared";
import { getPlayerScore }  from "./score-engine";
import { clearAllWeather } from "./weather-engine";
import { drawCards }       from "./draw-engine";

// ── Determinar ganador de la ronda ────────────────────────────
function resolveRoundWinner(state: GameState): GameState {
  const activeWeather = state.players[0].board.weather.effects;

  const score0 = getPlayerScore(state.players[0].board, activeWeather);
  const score1 = getPlayerScore(state.players[1].board, activeWeather);

  const isDraw    = score0 === score1;
  const winnerId  = isDraw ? null
    : score0 > score1
      ? state.players[0].id
      : state.players[1].id;

  const updatedRound = {
    ...state.currentRound,
    winnerId,
    isDraw,
  };

  return { ...state, currentRound: updatedRound };
}

// ── Aplicar pérdida de vida ───────────────────────────────────
function applyLives(state: GameState): GameState {
  const { winnerId, isDraw } = state.currentRound;

  const p0 = state.players[0];
  const p1 = state.players[1];
  const lost0 = isDraw || p0.id !== winnerId;
  const lost1 = isDraw || p1.id !== winnerId;

  return {
    ...state,
    players: [
      lost0 ? { ...p0, lives: p0.lives - 1 } : p0,
      lost1 ? { ...p1, lives: p1.lives - 1 } : p1,
    ],
  };
}

// ── Limpiar tablero para la siguiente ronda ───────────────────
function clearBoards(state: GameState): GameState {
  const clearPlayer = (p: PlayerState) => {
    const allBoardCards = [
      ...p.board.closeCombat.cards,
      ...p.board.rangedCombat.cards,
      ...p.board.siegeCombat.cards,
    ];
    return {
      ...p,
      graveyard: { cards: [...p.graveyard.cards, ...allBoardCards] },
      board: {
        ...p.board,
        closeCombat:  { ...p.board.closeCombat,  cards: [], horn: false },
        rangedCombat: { ...p.board.rangedCombat, cards: [], horn: false },
        siegeCombat:  { ...p.board.siegeCombat,  cards: [], horn: false },
      },
      passed: false,
    };
  };

  return {
    ...state,
    players: [clearPlayer(state.players[0]), clearPlayer(state.players[1])],
  };
}

// ── Iniciar siguiente ronda ───────────────────────────────────
function startNextRound(state: GameState): GameState {
  const nextRoundNumber = state.rounds.length + 1;

  // El ganador de la ronda anterior elige quién empieza
  // Por simplicidad: el ganador empieza; en empate mantiene el orden actual
  const firstPlayerId = state.currentRound.winnerId ?? state.turn.activePlayerId;

  // Roba 2 cartas cada jugador al inicio de ronda
  let newState = drawCards(state, 0, 2);
  newState = drawCards(newState, 1, 2);

  return {
    ...newState,
    phase:        Phase.Playing,
    rounds:       [...newState.rounds, newState.currentRound],
    currentRound: { roundNumber: nextRoundNumber, winnerId: null, isDraw: false },
    turn:         { activePlayerId: firstPlayerId, turnNumber: 1 },
  };
}

// ── Entrada pública ───────────────────────────────────────────
export function endRound(state: GameState): GameState {
  let newState = resolveRoundWinner(state);
  newState = applyLives(newState);
  newState = clearAllWeather(newState);
  newState = clearBoards(newState);

  // Comprobar si la partida ha terminado
  const anyEliminated = newState.players.some(p => p.lives <= 0);
  if (anyEliminated) {
    return { ...newState, phase: Phase.GameOver };
  }

  return startNextRound(newState);
}