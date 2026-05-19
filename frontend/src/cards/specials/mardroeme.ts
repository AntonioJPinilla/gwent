import type { SpecialCard } from "@gwent/shared";
import { Faction, Row, SpecialAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createMardroeme(): SpecialCard {
  return {
    id:          generateId("card"),
    name:        "Mardroeme",
    type:        "SPECIAL",
    faction:     Faction.Neutral,
    power:       0,
    ability:     SpecialAbility.Mardroeme,
    targetRow:   [Row.CloseCombat, Row.RangedCombat, Row.SiegeCombat],
    image:       "/assets/cards/specials/mardroeme.png",
    description: "Transforma los Berserkers de la fila elegida.",
  };
}