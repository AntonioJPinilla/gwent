import { WeatherCard } from "../weather-card";          // sube 1 → core/cards/
import { WeatherAbility } from "../../enums/weather-ability"; // sube 2 → core/enums/
import { Faction } from "../../enums/faction";               // sube 2 → core/enums/
import { Row } from "../../enums/row";                       // sube 2 → core/enums/

export const impenetrableFog: WeatherCard = {
  id:           "w_impenetrable_fog",
  name:         "Impenetrable Fog",
  type:         "WEATHER",
  faction:      Faction.Neutral,
  power:        0,
  ability:      WeatherAbility.ImpenetrableFog,
  affectedRows: [Row.RangedCombat],
  description:  "Sets the Strength of all units on the Ranged Combat row to 1.",
};