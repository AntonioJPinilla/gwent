// frontend/src/engine/effect-engine.ts
// líneas 1-6 — imports corregidos
import type { GameState, UnitCard, SpecialCard, LeaderCard, RowCard } from "@gwent/shared";
import { SpecialAbility, LeaderAbility, Row, UnitAbility } from "@gwent/shared";
import { applyScorch }                   from "./combat-engine";
import { clearAllWeather }               from "./weather-engine";
import { drawCards }                     from "./draw-engine";

// ── Decoy ─────────────────────────────────────────────────────
// Devuelve una carta de la fila a la mano y la sustituye por el Decoy
export function applyDecoy(
  state: GameState,
  playerIndex: 0 | 1,
  targetCardId: string,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];

  const rowKey =
    targetRow === Row.CloseCombat  ? "closeCombat"  :
    targetRow === Row.RangedCombat ? "rangedCombat" :
    "siegeCombat";

  const row = player.board[rowKey];
  const targetCard = row.cards.find((c: RowCard) => c.id === targetCardId);
  if (!targetCard || targetCard.type === "HERO") return state;

  const newRowCards = row.cards.filter((c: RowCard) => c.id !== targetCardId);
  const newHand = { cards: [...player.hand.cards, targetCard] };

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = {
    ...player,
    hand: newHand,
    board: {
      ...player.board,
      [rowKey]: { ...row, cards: newRowCards },
    },
  };

  return { ...state, players: updatedPlayers };
}

// ── Commander's Horn (carta especial) ─────────────────────────
function applyHornSpecial(
  state: GameState,
  playerIndex: 0 | 1,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];

  const rowKey =
    targetRow === Row.CloseCombat  ? "closeCombat"  :
    targetRow === Row.RangedCombat ? "rangedCombat" :
    "siegeCombat";

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = {
    ...player,
    board: {
      ...player.board,
      [rowKey]: { ...player.board[rowKey], horn: true },
    },
  };

  return { ...state, players: updatedPlayers };
}

// ── Mardroeme ─────────────────────────────────────────────────
// Transforma los Berserkers de la fila en su forma alternativa
function applyMardroeme(
  state: GameState,
  playerIndex: 0 | 1,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];

  const rowKey =
    targetRow === Row.CloseCombat  ? "closeCombat"  :
    targetRow === Row.RangedCombat ? "rangedCombat" :
    "siegeCombat";

  const row = player.board[rowKey];
  const transformedCards = row.cards.map((c: RowCard) => {
    if (c.type !== "UNIT") return c;
    const unit = c as UnitCard;
    if (!unit.abilities.includes(UnitAbility.Berserker)) return c;
    // Berserker transformado: fuerza base * 2, pierde habilidad Berserker
    return {
      ...unit,
      power: unit.power * 2,
      abilities: unit.abilities.filter(a => a !== UnitAbility.Berserker),
    };
  });

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = {
    ...player,
    board: {
      ...player.board,
      [rowKey]: { ...row, cards: transformedCards },
    },
  };

  return { ...state, players: updatedPlayers };
}

// ── Cartas especiales ─────────────────────────────────────────
export function applySpecialCard(
  state: GameState,
  card: SpecialCard,
  playerIndex: 0 | 1,
  targetRow: Row,
  targetCardId?: string,
): GameState {
  switch (card.ability) {
    case SpecialAbility.Scorch:         return applyScorch(state);
    case SpecialAbility.CommandersHorn: return applyHornSpecial(state, playerIndex, targetRow);
    case SpecialAbility.Mardroeme:      return applyMardroeme(state, playerIndex, targetRow);
    case SpecialAbility.Decoy:
      return targetCardId
        ? applyDecoy(state, playerIndex, targetCardId, targetRow)
        : state;
    default:
      return state;
  }
}

// ── Habilidades de líder ──────────────────────────────────────
export function applyLeaderAbility(
  state: GameState,
  leader: LeaderCard,
  playerIndex: 0 | 1,
): GameState {
  const player = state.players[playerIndex];
  if (player.leaderUsed) return state;

  let newState = state;

  switch (leader.ability) {
    // Foltest — elimina el clima y roba 1 carta
    case LeaderAbility.ClearWeatherAndDraw:
      newState = clearAllWeather(state);
      newState = drawCards(newState, playerIndex, 1);
      break;

    // Francesca — roba 2 cartas y descarta 1 (simplificado: roba 2)
    case LeaderAbility.DrawAndPickCard:
      newState = drawCards(state, playerIndex, 2);
      break;

    // Emhyr — roba 1 carta del mazo
    case LeaderAbility.DrawFromDeck:
      newState = drawCards(state, playerIndex, 1);
      break;

    // Eredin y Crach — implementados en sus respectivos engines
    default:
      break;
  }

  const updatedPlayers = [...newState.players] as typeof newState.players;
  updatedPlayers[playerIndex] = { ...newState.players[playerIndex], leaderUsed: true };

  return { ...newState, players: updatedPlayers };
}