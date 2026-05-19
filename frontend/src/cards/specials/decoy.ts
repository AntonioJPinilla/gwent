import type { SpecialCard } from "@gwent/shared";
import { Faction, Row, SpecialAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createDecoy(): SpecialCard {
  return {
    id:          generateId("card"),
    name:        "Decoy",
    type:        "SPECIAL",
    faction:     Faction.Neutral,
    power:       0,
    ability:     SpecialAbility.Decoy,
    targetRow:   [Row.CloseCombat, Row.RangedCombat, Row.SiegeCombat],
    image:       "/assets/cards/specials/decoy.png",
    description: "Devuelve una unidad del tablero a la mano y la sustituye.",
  };
}