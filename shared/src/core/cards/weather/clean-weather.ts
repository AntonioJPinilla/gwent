import { WeatherCard } from "../weather-card";          // sube 1 → core/cards/
import { WeatherAbility } from "../../enums/weather-ability"; // sube 2 → core/enums/
import { Faction } from "../../enums/faction";               // sube 2 → core/enums/
import { Row } from "../../enums/row";  

export const clearWeather: WeatherCard = {
  id:           "w_clear_weather",
  name:         "Clear Weather",
  type:         "WEATHER",
  faction:      Faction.Neutral,
  power:        0,
  ability:      WeatherAbility.ClearWeather,
  affectedRows: [],   // no afecta filas, cancela todos los climas activos
  description:  "Removes all Weather cards currently on the battlefield.",
};