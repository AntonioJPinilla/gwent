// ✅ special-card.ts
import { BaseCard } from "./base-card";
import { Row } from "../enums/row";
import { SpecialAbility } from "../enums/special-ability";

export interface SpecialCard extends BaseCard {
  type:       "SPECIAL";
  power:      0;
  ability:    SpecialAbility;
  targetRow?: Row[];
}