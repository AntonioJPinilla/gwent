// src/core/cards/leader-card.ts
import { BaseCard } from "./base-card";
import { LeaderAbility } from "../enums/leader-ability";

export interface LeaderCard extends BaseCard {
  type:        "LEADER";
  power:       0;
  ability:     LeaderAbility;
  passive:     boolean;
  activated:   boolean;
  oncePerGame: boolean;
}