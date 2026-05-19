// shared/src/core/board/weather-state.ts
import { WeatherAbility } from "../enums/weather-ability";
import { WeatherCard }    from "../cards/weather-card";

export interface WeatherState {
  active: WeatherCard[];   // cartas de clima en el área de clima
  effects: Set<WeatherAbility>;  // efectos actualmente en juego
}

export function createWeatherState(): WeatherState {
  return { active: [], effects: new Set() };
}