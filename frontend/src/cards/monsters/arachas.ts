import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createArachas(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Arachas",
    type:        "UNIT",
    faction:     Faction.Monsters,
    power:       4,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Muster],
    image:       "/assets/cards/monsters/arachas.png",
    description: "Muster: invoca todas las copias del mazo a la misma fila.",
  };
}