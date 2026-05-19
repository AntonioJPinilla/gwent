import type { SpecialCard } from "@gwent/shared";
import { Faction, Row, SpecialAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCommandersHorn(): SpecialCard {
  return {
    id:          generateId("card"),
    name:        "Commander's Horn",
    type:        "SPECIAL",
    faction:     Faction.Neutral,
    power:       0,
    ability:     SpecialAbility.CommandersHorn,
    targetRow:   [Row.CloseCombat, Row.RangedCombat, Row.SiegeCombat],
    image:       "/assets/cards/specials/horn.png",
    description: "Dobla la fuerza de todas las unidades en la fila elegida.",
  };
}