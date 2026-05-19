// ✅ weather-card.ts
import { BaseCard } from "./base-card";
import { Row } from "../enums/row";
import { WeatherAbility } from "../enums/weather-ability";

export interface WeatherCard extends BaseCard {
  type:         "WEATHER";
  power:        0;
  ability:      WeatherAbility;
  affectedRows: Row[];
}