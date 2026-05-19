// frontend/src/engine/weather-engine.ts
import type { GameState, WeatherCard } from "@gwent/shared";
import { WeatherAbility } from "@gwent/shared";

export function applyWeather(state: GameState, card: WeatherCard): GameState {
  const newEffects = new Set(state.players[0].board.weather.effects);
  newEffects.add(card.ability);

  // ClearWeather elimina todos los efectos de clima
  if (card.ability === WeatherAbility.ClearWeather) {
    newEffects.clear();
  }

  return {
    ...state,
    players: [
      {
        ...state.players[0],
        board: {
          ...state.players[0].board,
          weather: {
            active: card.ability === WeatherAbility.ClearWeather
              ? []
              : [...state.players[0].board.weather.active, card],
            effects: newEffects,
          },
        },
      },
      state.players[1],
    ],
  };
}

export function getActiveWeather(state: GameState): Set<WeatherAbility> {
  return state.players[0].board.weather.effects;
}

export function clearAllWeather(state: GameState): GameState {
  const emptyEffects = new Set<WeatherAbility>();

  const clearBoard = (player: typeof state.players[0]) => ({
    ...player,
    board: {
      ...player.board,
      weather: { active: [], effects: emptyEffects },
    },
  });

  return {
    ...state,
    players: [clearBoard(state.players[0]), clearBoard(state.players[1])],
  };
}