import type { WeatherCard } from "@gwent/shared";
import { Faction, Row, WeatherAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createClearWeather(): WeatherCard {
  return {
    id:           generateId("card"),
    name:         "Clear Weather",
    type:         "WEATHER",
    faction:      Faction.Neutral,
    power:        0,
    ability:      WeatherAbility.ClearWeather,
    affectedRows: [Row.CloseCombat, Row.RangedCombat, Row.SiegeCombat],
    image:        "/assets/cards/weather/clear-weather.png",
    description:  "Elimina todos los efectos de clima activos.",
  };
}