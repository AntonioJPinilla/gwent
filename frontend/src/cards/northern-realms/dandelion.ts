import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createDandelion(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Dandelion",
    type:        "UNIT",
    faction:     Faction.NorthernRealms,
    power:       2,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.CommandersHorn],
    isUnique:    true,
    image:       "/assets/cards/northern-realms/dandelion.png",
    description: "Dobla la fuerza de todas las unidades en su fila.",
  };
}