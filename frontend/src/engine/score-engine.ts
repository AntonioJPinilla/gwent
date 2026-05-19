// frontend/src/engine/score-engine.ts
// frontend/src/engine/score-engine.ts
import type { BoardRow, BoardState, ScoreState, RowCard } from "@gwent/shared";
import { WeatherAbility } from "@gwent/shared";

const WEATHER_PENALTY = 1;

function scoreRow(row: BoardRow, weathered: boolean, horn: boolean): number {
  if (row.cards.length === 0) return 0;

  const base = row.cards.map((card: RowCard) => {
    if (card.type === "HERO") return card.power;
    return weathered ? WEATHER_PENALTY : card.power;
  });

  const sum = base.reduce((acc: number, p: number) => acc + p, 0);

  if (horn) {
    const hornBonus = row.cards
      .filter((c: RowCard) => c.type !== "HERO")
      .reduce((acc: number, c: RowCard) => acc + (weathered ? WEATHER_PENALTY : c.power), 0);
    return sum + hornBonus;
  }

  return sum;
}

export function calculateBoardScore(
  board: BoardState,
  activeWeather: Set<WeatherAbility>,
): ScoreState {
  const closeWeathered  = activeWeather.has(WeatherAbility.BitingFrost);
  const rangedWeathered = activeWeather.has(WeatherAbility.ImpenetrableFog);
  const siegeWeathered  =
    activeWeather.has(WeatherAbility.TorrentialRain) ||
    activeWeather.has(WeatherAbility.SkelligeStorm);

  const closeCombat  = scoreRow(board.closeCombat,  closeWeathered,  board.closeCombat.horn);
  const rangedCombat = scoreRow(board.rangedCombat, rangedWeathered, board.rangedCombat.horn);
  const siegeCombat  = scoreRow(board.siegeCombat,  siegeWeathered,  board.siegeCombat.horn);

  return {
    closeCombat,
    rangedCombat,
    siegeCombat,
    total: closeCombat + rangedCombat + siegeCombat,
  };
}

export function getPlayerScore(board: BoardState, activeWeather: Set<WeatherAbility>): number {
  return calculateBoardScore(board, activeWeather).total;
}