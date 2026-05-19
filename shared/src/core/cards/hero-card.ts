// ✅ hero-card.ts
import { BaseCard } from "./base-card";
import { Row } from "../enums/row";

export interface HeroCard extends BaseCard {
  type:      "HERO";
  power:     number;
  rows:      Row[];
  abilities: never[];
}