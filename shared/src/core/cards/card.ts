// src/core/cards/card.ts
import { BaseCard } from "./base-card";
import { UnitCard } from "./unit-card";
import { HeroCard } from "./hero-card";
import { LeaderCard } from "./leader-card";
import { SpecialCard } from "./special-card";
import { WeatherCard } from "./weather-card";

export type Card =
  | BaseCard
  | UnitCard
  | HeroCard
  | LeaderCard
  | SpecialCard
  | WeatherCard;