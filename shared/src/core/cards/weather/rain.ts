import { WeatherCard } from "../weather-card";          // sube 1 → core/cards/
import { WeatherAbility } from "../../enums/weather-ability"; // sube 2 → core/enums/
import { Faction } from "../../enums/faction";               // sube 2 → core/enums/
import { Row } from "../../enums/row";  

export const torrentialRain: WeatherCard = {
  id:           "w_torrential_rain",
  name:         "Torrential Rain",
  type:         "WEATHER",
  faction:      Faction.Neutral,
  power:        0,
  ability:      WeatherAbility.TorrentialRain,
  affectedRows: [Row.SiegeCombat],
  description:  "Sets the Strength of all units on the Siege Combat row to 1.",
};