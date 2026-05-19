// shared/src/cards/weather/storm.ts
import { WeatherCard } from "../weather-card";          // sube 1 → core/cards/
import { WeatherAbility } from "../../enums/weather-ability"; // sube 2 → core/enums/
import { Faction } from "../../enums/faction";               // sube 2 → core/enums/
import { Row } from "../../enums/row";  


export const skelligeStorm: WeatherCard = {
  id:           "w_skellige_storm",
  name:         "Skellige Storm",
  type:         "WEATHER",
  faction:      Faction.Neutral,
  power:        0,
  ability:      WeatherAbility.SkelligeStorm,
  affectedRows: [Row.RangedCombat, Row.SiegeCombat],   // afecta dos filas
  description:  "Sets the Strength of all units on the Ranged and Siege rows to 1.",
};