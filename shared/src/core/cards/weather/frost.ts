// shared/src/core/cards/weather/frost.ts

import { WeatherCard } from "../weather-card";          // sube 1 → core/cards/
import { WeatherAbility } from "../../enums/weather-ability"; // sube 2 → core/enums/
import { Faction } from "../../enums/faction";               // sube 2 → core/enums/
import { Row } from "../../enums/row";                       // sube 2 → core/enums/

export const bitingFrost: WeatherCard = {
  id:           "w_biting_frost",
  name:         "Biting Frost",
  type:         "WEATHER",
  faction:      Faction.Neutral,
  power:        0,
  ability:      WeatherAbility.BitingFrost,
  affectedRows: [Row.CloseCombat],
  image:        "/assets/cards/weather/biting-frost.webp",
  description:  "Sets the Strength of all units on the Close Combat row to 1.",
  isUnique:     false,
};