// frontend/src/engine/combat-engine.ts
import type { GameState, UnitCard, HeroCard, RowCard, BoardRow } from "@gwent/shared";
import { Row, UnitAbility, WeatherAbility } from "@gwent/shared";
import { getActiveWeather } from "./weather-engine";

// ── Scorch ────────────────────────────────────────────────────
// Destruye todas las cartas no-héroe con la fuerza más alta del tablero
function getHighestPower(rows: BoardRow[], activeWeather: Set<WeatherAbility>): number {
  let max = 0;
  for (const row of rows) {
    const weathered =
      (row.row === Row.CloseCombat  && activeWeather.has(WeatherAbility.BitingFrost))    ||
      (row.row === Row.RangedCombat && activeWeather.has(WeatherAbility.ImpenetrableFog)) ||
      (row.row === Row.SiegeCombat  &&
        (activeWeather.has(WeatherAbility.TorrentialRain) ||
         activeWeather.has(WeatherAbility.SkelligeStorm)));

    for (const card of row.cards) {
      if (card.type === "HERO") continue;
      const power = weathered ? 1 : (card as UnitCard).power;
      if (power > max) max = power;
    }
  }
  return max;
}

function scorchRow(row: BoardRow, threshold: number, activeWeather: Set<WeatherAbility>): BoardRow {
  const weathered =
    (row.row === Row.CloseCombat  && activeWeather.has(WeatherAbility.BitingFrost))    ||
    (row.row === Row.RangedCombat && activeWeather.has(WeatherAbility.ImpenetrableFog)) ||
    (row.row === Row.SiegeCombat  &&
      (activeWeather.has(WeatherAbility.TorrentialRain) ||
       activeWeather.has(WeatherAbility.SkelligeStorm)));

  const survivors = row.cards.filter((c: RowCard) => {
    if (c.type === "HERO") return true;
    const power = weathered ? 1 : (c as UnitCard).power;
    return power < threshold;
  });

  return { ...row, cards: survivors };
}

export function applyScorch(state: GameState): GameState {
  const activeWeather = getActiveWeather(state);

  const allRows = state.players.flatMap(p => [
    p.board.closeCombat,
    p.board.rangedCombat,
    p.board.siegeCombat,
  ]);

  const threshold = getHighestPower(allRows, activeWeather);
  if (threshold === 0) return state;

  const updatedPlayers = state.players.map(player => ({
    ...player,
    board: {
      ...player.board,
      closeCombat:  scorchRow(player.board.closeCombat,  threshold, activeWeather),
      rangedCombat: scorchRow(player.board.rangedCombat, threshold, activeWeather),
      siegeCombat:  scorchRow(player.board.siegeCombat,  threshold, activeWeather),
    },
  })) as typeof state.players;

  return { ...state, players: updatedPlayers };
}

// ── Colocar carta en fila ─────────────────────────────────────
export function placeCardOnRow(
  state: GameState,
  card: UnitCard | HeroCard,
  playerIndex: 0 | 1,
  targetRow: Row,
): GameState {
  const player = state.players[playerIndex];

  const rowKey =
    targetRow === Row.CloseCombat  ? "closeCombat"  :
    targetRow === Row.RangedCombat ? "rangedCombat" :
    "siegeCombat";

  const updatedRow = {
    ...player.board[rowKey],
    cards: [...player.board[rowKey].cards, card],
  };

  const updatedPlayers = [...state.players] as typeof state.players;
  updatedPlayers[playerIndex] = {
    ...player,
    board: { ...player.board, [rowKey]: updatedRow },
  };

  // Si la carta tiene Scorch como habilidad, aplicar tras colocar
  let newState: GameState = { ...state, players: updatedPlayers };
  if (card.type === "UNIT" && (card as UnitCard).abilities.includes(UnitAbility.Scorch)) {
    newState = applyScorch(newState);
  }

  return newState;
}