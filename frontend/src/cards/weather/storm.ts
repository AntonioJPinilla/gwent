// frontend/src/cards/weather/storm.ts
import type { WeatherCard } from "@gwent/shared";
import { Faction, Row, WeatherAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

const stormAssets: Partial<Record<Faction, string>> = {
  [Faction.Skellige]:      "/assets/cards/skellige/storm.png",
  [Faction.Monsters]:      "/assets/cards/monsters/storm.png",
  [Faction.NorthernRealms]:"/assets/cards/northern-realms/storm.png",
};

const DEFAULT_STORM_ASSET = "/assets/cards/weather/storm.png";

export function createSkelligeStorm(faction: Faction = Faction.Neutral): WeatherCard {
  return {
    id:           generateId("card"),
    name:         "Skellige Storm",
    type:         "WEATHER",
    faction:      faction,
    power:        0,
    ability:      WeatherAbility.SkelligeStorm,
    affectedRows: [Row.RangedCombat, Row.SiegeCombat],
    image:        stormAssets[faction] ?? DEFAULT_STORM_ASSET,
    description:  "Reduce a 1 la fuerza de unidades a distancia y de asedio.",
  };
}