// frontend/src/engine/turn-engine.ts
import type { GameState, UnitCard, HeroCard, SpecialCard, WeatherCard } from "@gwent/shared";
import { Phase, Row, UnitAbility, SpecialAbility } from "@gwent/shared";
import { placeCardOnRow }     from "./combat-engine";
import { applyUnitAbilities } from "./ability-engine";
import { applySpecialCard }   from "./effect-engine";
import { applyWeather }       from "./weather-engine";
import { drawCards }          from "./draw-engine";

// ── Helpers ───────────────────────────────────────────────────
function removeFromHand(state: GameState, playerIndex: 0 | 1, cardId: string): GameState {
  const player = state.players[playerIndex];
  const newHand = { cards: player.hand.cards.filter(c => c.id !== cardId) };
  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...player, hand: newHand };
  return { ...state, players: updatedPlayers };
}

function nextPlayer(state: GameState): GameState {
  const ids = state.players.map(p => p.id);
  const nextId = state.turn.activePlayerId === ids[0] ? ids[1] : ids[0];
  return {
    ...state,
    turn: { ...state.turn, activePlayerId: nextId, turnNumber: state.turn.turnNumber + 1 },
  };
}

// ── Jugar carta de unidad / héroe ─────────────────────────────
export function playUnitCard(
  state: GameState,
  playerIndex: 0 | 1,
  cardId: string,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];
  const card = player.hand.cards.find(c => c.id === cardId) as UnitCard | HeroCard | undefined;
  if (!card) return state;

  let newState = removeFromHand(state, playerIndex, cardId);
  newState = placeCardOnRow(newState, card, playerIndex, targetRow);

  // Spy: la carta va al tablero del rival y tú robas 2
  if (card.type === "UNIT" && (card as UnitCard).abilities.includes(UnitAbility.Spy)) {
    const rival = (1 - playerIndex) as 0 | 1;
    newState = placeCardOnRow(state, card, rival, targetRow);
    newState = removeFromHand(newState, playerIndex, cardId);
    newState = drawCards(newState, playerIndex, 2);
    return nextPlayer(newState);
  }

  // Medic: roba 1 carta del cementerio (simplificado: roba del mazo)
  if (card.type === "UNIT" && (card as UnitCard).abilities.includes(UnitAbility.Medic)) {
    newState = drawCards(newState, playerIndex, 1);
  }

  // Muster: coloca todas las cartas con el mismo nombre del mazo en la misma fila
  if (card.type === "UNIT" && (card as UnitCard).abilities.includes(UnitAbility.Muster)) {
    const player2 = newState.players[playerIndex];
    const musterCards = player2.deck.cards.filter(
      c => c.name === card.name
    ) as UnitCard[];

    let musterState = newState;
    for (const mc of musterCards) {
      musterState = placeCardOnRow(musterState, mc, playerIndex, targetRow);
      // Quitar del mazo
      const p = musterState.players[playerIndex];
      const newDeck = { cards: p.deck.cards.filter(c => c.id !== mc.id) };
      const up = [...musterState.players] as typeof musterState.players;
      up[playerIndex] = { ...p, deck: newDeck };
      musterState = { ...musterState, players: up };
    }
    newState = musterState;
  }

  newState = applyUnitAbilities(newState, card as UnitCard, playerIndex, targetRow);

  return nextPlayer(newState);
}

// ── Jugar carta especial ──────────────────────────────────────
export function playSpecialCard(
  state: GameState,
  playerIndex: 0 | 1,
  cardId: string,
  targetRow: Row,
  targetCardId?: string,
): GameState {
  const player = state.players[playerIndex];
  const card = player.hand.cards.find(c => c.id === cardId) as SpecialCard | undefined;
  if (!card) return state;

  let newState = removeFromHand(state, playerIndex, cardId);

  // Decoy no va al cementerio, vuelve a la mano
  if (card.ability !== SpecialAbility.Decoy) {
    const p = newState.players[playerIndex];
    const newGraveyard = { cards: [...p.graveyard.cards, card] };
    const up = [...newState.players] as typeof newState.players;
    up[playerIndex] = { ...p, graveyard: newGraveyard };
    newState = { ...newState, players: up };
  }

  newState = applySpecialCard(newState, card, playerIndex, targetRow, targetCardId);

  return nextPlayer(newState);
}

// ── Jugar carta de clima ──────────────────────────────────────
export function playWeatherCard(
  state: GameState,
  playerIndex: 0 | 1,
  cardId: string,
): GameState {
  const player = state.players[playerIndex];
  const card = player.hand.cards.find(c => c.id === cardId) as WeatherCard | undefined;
  if (!card) return state;

  let newState = removeFromHand(state, playerIndex, cardId);
  newState = applyWeather(newState, card);

  return nextPlayer(newState);
}

// ── Pasar ─────────────────────────────────────────────────────
export function passRound(state: GameState, playerIndex: 0 | 1): GameState {
  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = { ...state.players[playerIndex], passed: true };

  const newState = { ...state, players: updatedPlayers };

  // Si ambos han pasado, la ronda termina
  const bothPassed = newState.players.every(p => p.passed);
  if (bothPassed) {
    return { ...newState, phase: Phase.RoundEnd };
  }

  return nextPlayer(newState);
}