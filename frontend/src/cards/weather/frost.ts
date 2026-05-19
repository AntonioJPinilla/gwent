import type { WeatherCard } from "@gwent/shared";
import { Faction, Row, WeatherAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createBitingFrost(): WeatherCard {
  return {
    id:           generateId("card"),
    name:         "Biting Frost",
    type:         "WEATHER",
    faction:      Faction.Neutral,
    power:        0,
    ability:      WeatherAbility.BitingFrost,
    affectedRows: [Row.CloseCombat],
    image:        "/assets/cards/weather/frost.png",
    description:  "Reduce a 1 la fuerza de todas las unidades de combate cercano.",
  };
}