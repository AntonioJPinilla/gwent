
import { BaseCard } from "./base-card";
import { Row } from "../enums/row";
import { UnitAbility } from "../enums/unit-ability";

export interface UnitCard extends BaseCard {
  type:      "UNIT";
  power:     number;
  rows:      Row[];
  abilities: UnitAbility[];
  isSideDeckCard?: boolean;
}