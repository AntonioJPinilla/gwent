import type { SpecialCard } from "@gwent/shared";
import { Faction, SpecialAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createScorch(): SpecialCard {
  return {
    id:          generateId("card"),
    name:        "Scorch",
    type:        "SPECIAL",
    faction:     Faction.Neutral,
    power:       0,
    ability:     SpecialAbility.Scorch,
    image:       "/assets/cards/specials/scorch.png",
    description: "Destruye todas las unidades con la fuerza más alta del tablero.",
  };
}