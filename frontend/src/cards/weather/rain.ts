import type { WeatherCard } from "@gwent/shared";
import { Faction, Row, WeatherAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createTorrentialRain(): WeatherCard {
  return {
    id:           generateId("card"),
    name:         "Torrential Rain",
    type:         "WEATHER",
    faction:      Faction.Neutral,
    power:        0,
    ability:      WeatherAbility.TorrentialRain,
    affectedRows: [Row.SiegeCombat],
    image:        "/assets/cards/weather/rain.png",
    description:  "Reduce a 1 la fuerza de todas las unidades de asedio.",
  };
}