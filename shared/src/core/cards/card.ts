// shared/src/core/cards/card.ts
import type { UnitCard }    from "./unit-card";
import type { HeroCard }    from "./hero-card";
import type { LeaderCard }  from "./leader-card";
import type { SpecialCard } from "./special-card";
import type { WeatherCard } from "./weather-card";

export type Card =
  | UnitCard
  | HeroCard
  | LeaderCard
  | SpecialCard
  | WeatherCard;