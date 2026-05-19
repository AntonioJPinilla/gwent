import type { WeatherCard } from "@gwent/shared";
import { Faction, Row, WeatherAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createImpenetrableFog(): WeatherCard {
  return {
    id:           generateId("card"),
    name:         "Impenetrable Fog",
    type:         "WEATHER",
    faction:      Faction.Neutral,
    power:        0,
    ability:      WeatherAbility.ImpenetrableFog,
    affectedRows: [Row.RangedCombat],
    image:        "/assets/cards/weather/fog.png",
    description:  "Reduce a 1 la fuerza de todas las unidades de combate a distancia.",
  };
}